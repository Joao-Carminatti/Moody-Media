"use client";
import { useRef } from "react";
import { LazyMotion, domAnimation, m, useScroll } from "motion/react";

// Linha do tempo: horizontal no desktop, vertical no celular. A linha "se desenha" ao rolar.
export function TimelineH({ steps, light = false }: { steps: [string, string][]; light?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const track = light ? "bg-ink/15" : "bg-white/15";
  const text = light ? "text-[#4a4f5e]" : "text-muted";
  return (
    <LazyMotion features={domAnimation}>
      <div ref={ref} className="relative">
        <div aria-hidden="true" className={`absolute left-0 right-0 top-3 hidden h-px lg:block ${track}`}>
          <m.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-brand" />
        </div>
        <div aria-hidden="true" className={`absolute bottom-0 left-3 top-0 w-px lg:hidden ${track}`}>
          <m.div style={{ scaleY: scrollYProgress }} className="h-full origin-top bg-brand" />
        </div>
        <ol className="relative grid gap-12 pl-10 lg:grid-cols-5 lg:gap-6 lg:pl-0">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative list-none lg:pt-12">
              <span aria-hidden="true" className="absolute left-[-2.5rem] top-0 grid size-6 place-items-center rounded-full bg-brand font-mono text-[0.7rem] font-medium text-[#0a0a0a] lg:left-0">{i + 1}</span>
              <h3 className="pt-0.5 text-xl font-normal lg:pt-0">{t}</h3>
              <p className={`mt-2 text-sm font-light ${text}`}>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </LazyMotion>
  );
}