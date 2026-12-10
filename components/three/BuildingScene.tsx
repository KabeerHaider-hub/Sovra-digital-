"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { buildBlueprint, type Part } from "./buildingData";

/* Scroll progress lives outside React so scrolling never triggers re-renders. */
const scroll = { target: 0, mouseX: 0, mouseY: 0 };
const BG = new THREE.Color("#04060c");

/**
 * Patches a built-in PBR material so each instance scales up and drops into place
 * when the scroll progress passes its "aDelay" attribute. Runs fully on the GPU.
 */
function withAssembly<T extends THREE.Material>(mat: T, uniforms: { uProgress: { value: number } }, flash = true): T {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uProgress = uniforms.uProgress;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uProgress;
        attribute float aDelay;
        varying float vArrive;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        float tA = aDelay < 0.0 ? 1.0 : smoothstep(aDelay, aDelay + 0.04, uProgress);
        vArrive = tA;
        transformed *= mix(0.0001, 1.0, tA);`,
      )
      .replace(
        "#include <project_vertex>",
        `vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition.y += (1.0 - tA) * (1.0 - tA) * 4.0;
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`,
      );
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>\nvarying float vArrive;`);
    if (flash)
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <dithering_fragment>",
        `#include <dithering_fragment>\n gl_FragColor.rgb += vec3(0.0, 0.85, 1.0) * vArrive * (1.0 - vArrive) * 3.0;`,
      );
  };
  mat.customProgramCacheKey = () => `thronz-assembly-${flash}`;
  return mat;
}

function useInstanced(parts: Part[]) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => {
    const g = new THREE.BoxGeometry(1, 1, 1);
    g.setAttribute("aDelay", new THREE.InstancedBufferAttribute(new Float32Array(parts.map((p) => p.d)), 1));
    return g;
  }, [parts]);
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3();
    parts.forEach((p, i) => {
      q.setFromEuler(e.set(0, p.r, 0));
      m.compose(v.set(...p.p), q, s.set(...p.s));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
  }, [parts]);
  return { ref, geometry };
}

/* Ground: glowing grid and pathways along the X arms */
const groundFragment = /* glsl */ `
  uniform vec3 uCyan; uniform float uTime; uniform float uProgress; varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 120.0;
    float r = length(p);
    float glow = exp(-r * 0.12) * (0.5 + uProgress * 0.35);
    vec2 g = abs(fract(p * 0.25) - 0.5);
    float grid = (1.0 - smoothstep(0.0, 0.025, min(g.x, g.y))) * exp(-r * 0.05) * 0.25;
    vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * p;
    float lane = min(abs(q.x), abs(q.y));
    float path = (1.0 - smoothstep(0.0, 0.12, lane)) * exp(-r * 0.035) * step(8.5, r);
    float pulse = smoothstep(0.8, 1.0, fract(r * 0.06 - uTime * 0.22));
    float a = glow * 0.22 + grid + path * (0.4 + pulse * 2.0);
    gl_FragColor = vec4(uCyan * a, a);
  }
`;
const passVertex = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

/* Planetary horizon: a huge sphere with a glowing atmosphere rim, as in the reference */
const planetVertex = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const planetFragment = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main(){
    float rim = pow(1.0 - max(dot(vN, vV), 0.0), 7.0);
    vec3 col = mix(vec3(0.01,0.03,0.06), vec3(0.45,0.9,1.0), rim);
    gl_FragColor = vec4(col * (0.12 + rim * 0.9), 1.0);
  }`;

const CYAN_HDR = new THREE.Color(0.22, 1.7, 2.3);

function Scene({ reduced, mobile }: { reduced: boolean; mobile: boolean }) {
  const { gl, scene, camera, size } = useThree();
  const bp = useMemo(() => buildBlueprint(), []);
  const uniforms = useMemo(() => ({ uProgress: { value: 0 } }), []);
  const smooth = useRef(scroll.target);
  const halo = useRef<THREE.Mesh>(null);
  const tipLight = useRef<THREE.PointLight>(null);

  const mats = useMemo(() => {
    const structure = withAssembly(new THREE.MeshStandardMaterial({ color: "#dfe6ee", roughness: 0.35, metalness: 0.1, envMapIntensity: 0.8 }), uniforms);
    const glass = withAssembly(
      new THREE.MeshPhysicalMaterial({ color: "#071a2e", roughness: 0.05, metalness: 0.95, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.2, emissive: new THREE.Color("#03192b"), emissiveIntensity: 0.35 }),
      uniforms,
    );
    const light = withAssembly(new THREE.MeshBasicMaterial({ color: CYAN_HDR, toneMapped: false }), uniforms, false);
    const depth = withAssembly(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), uniforms, false);
    return { structure, glass, light, depth };
  }, [uniforms]);

  const S = useInstanced(bp.structure);
  const G = useInstanced(bp.glass);
  const L = useInstanced(bp.light);

  const groundMat = useMemo(
    () => new THREE.ShaderMaterial({ vertexShader: passVertex, fragmentShader: groundFragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uCyan: { value: new THREE.Color("#00d9ff") }, uTime: { value: 0 }, uProgress: { value: 0 } } }),
    [],
  );
  const planetMat = useMemo(() => new THREE.ShaderMaterial({ vertexShader: planetVertex, fragmentShader: planetFragment }), []);

  // Environment reflections, fog, background
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.22;
    scene.background = BG;
    scene.fog = new THREE.Fog(BG, 38, 110);
    return () => {
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  // Post-processing: bloom on the light strips
  const composer = useMemo(() => {
    const c = new EffectComposer(gl);
    c.addPass(new RenderPass(scene, camera));
    c.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), mobile ? 0.55 : 0.7, 0.5, 1.0));
    c.addPass(new OutputPass());
    return c;
  }, [gl, scene, camera, mobile]);
  useEffect(() => {
    composer.setPixelRatio(gl.getPixelRatio() * (mobile ? 0.6 : 1));
    composer.setSize(size.width, size.height);
  }, [composer, gl, size, mobile]);

  // Frame the building to the right of the copy on wide screens
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    if (size.width > 1024) cam.setViewOffset(size.width, size.height, -size.width * 0.16, 0, size.width, size.height);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  }, [camera, size]);

  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smooth.current += (scroll.target - smooth.current) * (reduced ? 1 : 1 - Math.exp(-dt * 3.5));
    const p = smooth.current;
    uniforms.uProgress.value = p;
    groundMat.uniforms.uTime.value = state.clock.elapsedTime;
    groundMat.uniforms.uProgress.value = p;

    if (halo.current) {
      const t = THREE.MathUtils.smoothstep(p, 0.955, 0.995);
      halo.current.scale.setScalar(Math.max(0.0001, t));
      halo.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
    if (tipLight.current) tipLight.current.intensity = THREE.MathUtils.smoothstep(p, 0.97, 1) * 40;

    // cinematic camera: low and close on the podium, rising and pulling back as the tower grows
    const aspect = size.width / size.height;
    const fit = aspect < 1 ? 1 + (1 - aspect) * 1.1 : 1;
    const idle = reduced ? 0 : state.clock.elapsedTime * 0.02;
    const angle = 0.78 + p * 1.6 + idle + scroll.mouseX * 0.1;
    const e = p * p * (3 - 2 * p);
    const radius = (19.5 + e * 11.5) * fit;
    const height = 5.5 + e * 9.5 + scroll.mouseY * 0.5;
    camera.position.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
    look.set(0, 1.6 + e * 7.4 + (aspect < 1 ? -0.5 : 0), 0);
    camera.lookAt(look);

    composer.render(dt);
  }, 1);

  return (
    <group>
      <hemisphereLight args={["#bfe9ff", "#05070b", 0.35]} />
      <directionalLight
        position={[14, 26, 10]}
        intensity={1.5}
        castShadow={!mobile}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={22}
        shadow-camera-bottom={-6}
        shadow-camera-far={70}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-16, 8, -12]} intensity={0.6} color="#4fb8ff" />
      <pointLight position={[0, 0.6, 0]} intensity={30} distance={18} color="#00d9ff" decay={1.6} />

      <instancedMesh ref={S.ref} args={[S.geometry, mats.structure, bp.structure.length]} castShadow receiveShadow customDepthMaterial={mats.depth} />
      <instancedMesh ref={G.ref} args={[G.geometry, mats.glass, bp.glass.length]} castShadow receiveShadow customDepthMaterial={mats.depth} />
      <instancedMesh ref={L.ref} args={[L.geometry, mats.light, bp.light.length]} />

      {/* crown halo + beacon */}
      <mesh ref={halo} position={[0, bp.topY + 1.6, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.25, 0.035, 12, 96]} />
        <meshBasicMaterial color={CYAN_HDR} toneMapped={false} />
      </mesh>
      <pointLight ref={tipLight} position={[0, bp.topY + 3, 0]} intensity={0} distance={14} color="#00d9ff" />

      {/* polished ground + glowing pathways */}
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[220, 220]} />
        <meshStandardMaterial color="#05080f" roughness={0.55} metalness={0.3} envMapIntensity={0} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position-y={0.01} material={groundMat}>
        <planeGeometry args={[120, 120]} />
      </mesh>

      {/* planetary horizon */}
      <mesh position={[-10, -95, -150]} material={planetMat}>
        <sphereGeometry args={[130, 64, 64]} />
      </mesh>
    </group>
  );
}

export default function BuildingScene() {
  const reduced = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scroll.target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const onMove = (e: PointerEvent) => {
      scroll.mouseX = e.clientX / window.innerWidth - 0.5;
      scroll.mouseY = e.clientY / window.innerHeight - 0.5;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (!reduced) window.addEventListener("pointermove", onMove, { passive: true });
    const ro = new ResizeObserver(onScroll);
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
    };
  }, [reduced]);

  return (
    <Canvas
      shadows={!mobile ? { type: THREE.PCFSoftShadowMap } : false}
      dpr={mobile ? [1, 1.25] : [1, 1.6]}
      camera={{ fov: 34, near: 0.1, far: 400, position: [12, 4, 12] }}
      gl={{ antialias: !mobile, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 0.95 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Scene reduced={reduced} mobile={mobile} />
    </Canvas>
  );
}
