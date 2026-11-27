"use client";
import { useRef } from "react";
import { LazyMotion, domAnimation, m, useScroll } from "motion/react";

// Linha do tempo: horizontal no desktop, vertical no celular. A linha "se desenha" ao rolar.
export function TimelineH({ steps, light = false }: { steps: [string, string][]; light?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const track = light ? "bg-ink/15" : "bg-white/15";
  const fill = light ? "bg-ink" : "bg-accent";
  const dot = light ? "border-ink bg-[#eceef3]" : "border-accent bg-ink-2";
  const text = light ? "text-[#4a4f5e]" : "text-muted";
  return (
    <LazyMotion features={domAnimation}>
      <div ref={ref} className="relative">
        <div aria-hidden="true" className={`absolute left-0 right-0 top-[0.3rem] hidden h-px lg:block ${track}`}>
          <m.div style={{ scaleX: scrollYProgress }} className={`h-full origin-left ${fill}`} />
        </div>
        <div aria-hidden="true" className={`absolute bottom-0 left-[0.3rem] top-0 w-px lg:hidden ${track}`}>
          <m.div style={{ scaleY: scrollYProgress }} className={`h-full origin-top ${fill}`} />
        </div>
        <ol className="relative grid gap-12 pl-8 lg:grid-cols-5 lg:gap-6 lg:pl-0">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative list-none lg:pt-10">
              <span aria-hidden="true" className={`absolute left-[-2rem] top-1 size-2.5 rounded-full border ${dot} lg:left-0 lg:top-0`} />
              <span className={`label !text-[0.7rem] ${light ? "!text-[#4a4f5e]" : ""}`}>0{i + 1}</span>
              <h3 className="mt-3 text-xl font-normal">{t}</h3>
              <p className={`mt-2 text-sm font-light ${text}`}>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </LazyMotion>
  );
}