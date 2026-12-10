"use client";
import { useRef } from "react";
import { LazyMotion, domAnimation, m, useScroll, useSpring } from "motion/react";

// Linha do tempo: horizontal no desktop, vertical no celular. A linha se desenha ao rolar.
export function TimelineH({ steps, dark = false }: { steps: [string, string][]; light?: boolean; dark?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });
  const track = dark ? "bg-white/12" : "bg-ink/10";
  const fill = dark ? "bg-white" : "bg-ink";
  const text = dark ? "text-white/60" : "text-muted";
  const dot = dark ? "border-white/25 bg-ink text-white" : "border-line-strong bg-white text-ink";
  return (
    <LazyMotion features={domAnimation}>
      <div ref={ref} className="relative">
        <div aria-hidden="true" className={`absolute left-5 right-5 top-5 hidden h-px lg:block ${track}`}>
          <m.div style={{ scaleX: p }} className={`h-full origin-left ${fill}`} />
        </div>
        <div aria-hidden="true" className={`absolute bottom-4 left-5 top-5 w-px lg:hidden ${track}`}>
          <m.div style={{ scaleY: p }} className={`h-full origin-top ${fill}`} />
        </div>
        <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
          {steps.map(([t, d], i) => (
            <li key={t} className="relative grid grid-cols-[2.5rem_1fr] gap-4 lg:block">
              <span aria-hidden="true" className={`tabular relative grid size-10 place-items-center rounded-full border text-sm font-semibold ${dot}`}>{i + 1}</span>
              <div className="pt-1.5 lg:pt-6">
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{t}</h3>
                <p className={`mt-1.5 text-[0.95rem] leading-relaxed ${text}`}>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </LazyMotion>
  );
}
