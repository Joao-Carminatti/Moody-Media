"use client";
import { LazyMotion, domAnimation, m, useScroll, useSpring } from "motion/react";
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return (
    <LazyMotion features={domAnimation}>
      <m.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-ink" />
    </LazyMotion>
  );
}
