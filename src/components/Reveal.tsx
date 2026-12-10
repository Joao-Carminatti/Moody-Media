"use client";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
// Entrada discreta ao entrar na tela, a partir de um estado já visível (nada some sem JS ou em captura).
// Desligada com prefers-reduced-motion.
export function Reveal({ children, delay = 0, className = "h-full", y = 16 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <LazyMotion features={domAnimation}>
      <m.div className={className} initial={{ y }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </m.div>
    </LazyMotion>
  );
}
