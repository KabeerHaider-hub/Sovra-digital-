"use client";
import { motion, type HTMLMotionProps } from "framer-motion";

export function Reveal({ delay = 0, y = 28, children, ...rest }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, sub, align = "left" }: { eyebrow: string; title: React.ReactNode; sub?: string; align?: "left" | "center" }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">[ {eyebrow} ]</p>
      <h2 className="mt-4 font-display text-[2.15rem] sm:text-4xl font-medium leading-[1.02] tracking-tight text-snow md:text-6xl">{title}</h2>
      {sub && <p className="mt-4 text-base md:mt-6 md:text-lg leading-relaxed text-silver">{sub}</p>}
    </Reveal>
  );
}
