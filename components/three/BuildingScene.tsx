"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { buildBlueprint } from "./buildingData";

/* Scroll progress lives outside React so scrolling never triggers re-renders. */
const scroll = { target: 0, mouseX: 0, mouseY: 0 };

const blockVertex = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  attribute float aDelay;
  attribute float aMat;
  varying vec3 vLocal;
  varying vec3 vScale;
  varying vec3 vNormalW;
  varying vec3 vNormalL;
  varying float vArrive;
  varying float vMat;
  varying float vDepth;
  varying float vWorldY;

  void main() {
    vNormalL = normal;
    float t = aDelay < 0.0 ? 1.0 : smoothstep(aDelay, aDelay + 0.045, uProgress);
    vArrive = t;
    vMat = aMat;
    vLocal = position;
    vScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
    vNormalW = normalize(mat3(instanceMatrix) * normal);

    vec4 world = instanceMatrix * vec4(position * mix(0.001, 1.0, t), 1.0);
    // blocks drop in from above and settle
    float e = 1.0 - t;
    world.y += e * e * 3.2;
    vWorldY = world.y;
    vec4 mv = modelViewMatrix * world;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const blockFragment = /* glsl */ `
  uniform vec3 uCyan;
  uniform vec3 uFog;
  uniform float uTime;
  varying vec3 vLocal;
  varying vec3 vScale;
  varying vec3 vNormalW;
  varying vec3 vNormalL;
  varying float vArrive;
  varying float vMat;
  varying float vDepth;
  varying float vWorldY;

  void main() {
    if (vArrive < 0.002) discard;
    vec3 n = normalize(vNormalW);

    // distance to the nearest box edge, in world units
    vec3 d = (0.5 - abs(vLocal)) * vScale;
    vec3 an = abs(normalize(vNormalL));
    float edge;
    if (an.x > 0.5) edge = min(d.y, d.z);
    else if (an.y > 0.5) edge = min(d.x, d.z);
    else edge = min(d.x, d.y);
    float edgeGlow = 1.0 - smoothstep(0.0, 0.03, edge);

    // simple architectural lighting
    vec3 keyDir = normalize(vec3(0.5, 1.0, 0.35));
    float diff = max(dot(n, keyDir), 0.0);
    float rim = pow(1.0 - abs(n.y), 2.0) * 0.25;
    vec3 white = vec3(0.86, 0.9, 0.95);
    vec3 glass = vec3(0.03, 0.09, 0.16);
    vec3 base = mix(glass, white, vMat);
    vec3 col = base * (0.28 + 0.78 * diff) + rim * vec3(0.4, 0.75, 1.0) * vMat;

    // cyan under-light on the lower part of each block
    float lower = 1.0 - smoothstep(0.0, 0.55, (vLocal.y + 0.5) * vScale.y);
    col += uCyan * lower * 0.22 * (1.0 - an.y);

    // glass windows: faint horizontal light bands
    if (vMat < 0.5) {
      float band = smoothstep(0.35, 0.5, fract(vLocal.y * 2.0 + 0.25));
      col += uCyan * 0.18 * band * (1.0 - an.y);
    }

    col = mix(col, vec3(0.45, 0.95, 1.0), edgeGlow * (0.5 + 0.4 * vMat));
    // arrival flash
    col += uCyan * (vArrive * (1.0 - vArrive)) * 3.0;

    float fog = smoothstep(24.0, 70.0, vDepth);
    col = mix(col, uFog, fog);
    gl_FragColor = vec4(col, 1.0);
  }
`;

const groundVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const groundFragment = /* glsl */ `
  uniform vec3 uCyan;
  uniform float uTime;
  uniform float uProgress;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 60.0;
    float r = length(p);
    float glow = exp(-r * 0.22) * (0.55 + uProgress * 0.4);
    // fine grid
    vec2 g = abs(fract(p * 0.5) - 0.5);
    float grid = (1.0 - smoothstep(0.0, 0.03, min(g.x, g.y))) * exp(-r * 0.09) * 0.35;
    // illuminated pathways along the X arms, with pulses travelling outward
    vec2 q = mat2(0.7071, -0.7071, 0.7071, 0.7071) * p;
    float lane = min(abs(q.x), abs(q.y));
    float path = (1.0 - smoothstep(0.0, 0.09, lane)) * exp(-r * 0.07);
    float pulse = smoothstep(0.75, 1.0, fract(r * 0.12 - uTime * 0.25));
    float a = glow * 0.6 + grid + path * (0.35 + pulse * 1.4);
    gl_FragColor = vec4(uCyan * a, a);
  }
`;

function Building({ reduced }: { reduced: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const smooth = useRef(scroll.target);
  const { camera, size } = useThree();
  const blocks = useMemo(() => buildBlueprint(), []);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: blockVertex,
        fragmentShader: blockFragment,
        uniforms: {
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uCyan: { value: new THREE.Color("#00d9ff") },
          uFog: { value: new THREE.Color("#05070b") },
        },
      }),
    [],
  );
  const groundMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: groundVertex,
        fragmentShader: groundFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uCyan: { value: new THREE.Color("#00d9ff") }, uTime: { value: 0 }, uProgress: { value: 0 } },
      }),
    [],
  );

  const geometry = useMemo(() => {
    const g = new THREE.BoxGeometry(1, 1, 1);
    g.setAttribute("aDelay", new THREE.InstancedBufferAttribute(new Float32Array(blocks.map((b) => b.d)), 1));
    g.setAttribute("aMat", new THREE.InstancedBufferAttribute(new Float32Array(blocks.map((b) => b.m)), 1));
    return g;
  }, [blocks]);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    blocks.forEach((b, i) => {
      e.set(0, b.r, 0);
      q.setFromEuler(e);
      m.compose(new THREE.Vector3(...b.p), q, new THREE.Vector3(...b.s));
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
  }, [blocks]);

  // Shift the framing so the building sits to the right of the copy on wide screens
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    if (size.width > 1024) cam.setViewOffset(size.width, size.height, -size.width * 0.17, 0, size.width, size.height);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  }, [camera, size]);

  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smooth.current += (scroll.target - smooth.current) * (reduced ? 1 : 1 - Math.exp(-dt * 4));
    const p = smooth.current;
    material.uniforms.uProgress.value = p;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    groundMat.uniforms.uTime.value = state.clock.elapsedTime;
    groundMat.uniforms.uProgress.value = p;

    const idle = reduced ? 0 : state.clock.elapsedTime * 0.025;
    const angle = 0.75 + p * 1.9 + idle + scroll.mouseX * 0.12;
    const aspect = size.width / size.height;
    const fit = aspect < 1 ? 1 + (1 - aspect) * 1.25 : 1;
    const radius = (17 + p * 9) * fit;
    const height = 5.5 + p * 7 + scroll.mouseY * 0.6;
    camera.position.set(Math.cos(angle) * radius, height, Math.sin(angle) * radius);
    look.set(0, 1.4 + p * 4.6 + (aspect < 1 ? 2.2 : 0), 0);
    camera.lookAt(look);
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[geometry, material, blocks.length]} />
      <mesh rotation-x={-Math.PI / 2} position-y={0.001} material={groundMat}>
        <planeGeometry args={[60, 60]} />
      </mesh>
    </group>
  );
}

export default function BuildingScene() {
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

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
      dpr={isMobile ? [1, 1.25] : [1, 1.75]}
      camera={{ fov: 34, near: 0.1, far: 120, position: [10, 4, 10] }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Building reduced={reduced} />
    </Canvas>
  );
}
