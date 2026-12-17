"use client";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "./Avatar";
import { Icon } from "./Icon";

type T = { name: string; role: string; text: string };

// Carrossel de depoimentos (para a faixa escura da home): um cartão por vez, troca sozinho.
// O tempo de cada cartão acompanha o tamanho do texto, e a barra no indicador ativo mostra quanto falta.
// Pausa com o mouse em cima, com foco do teclado, fora da tela ou com a aba oculta.
// Com prefers-reduced-motion não troca sozinho (navegação só pelas setas e indicadores).
// Todos os cartões ficam empilhados na mesma célula do grid: a altura é a do mais alto, sem pulo de layout.
const readMs = (text: string) => Math.min(16000, Math.max(8000, text.length * 32));

export function TestimonialCarousel({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reduce, setReduce] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = items.length;
  const go = (k: number) => setI(((k % n) + n) % n);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setReduce(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    const vis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", vis);
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => { mq.removeEventListener("change", upd); document.removeEventListener("visibilitychange", vis); io.disconnect(); };
  }, []);

  const auto = n > 1 && !reduce;
  const running = auto && !hover && !focus && onScreen && tabVisible;

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Depoimentos de clientes"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocus(false); }}
    >
      {/* Cartão branco sobre a faixa escura, canto inferior direito bem arredondado e uma placa deslocada atrás (profundidade). */}
      <div className="relative">
        <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[1.5rem] rounded-br-[3.5rem] bg-white/[0.08] ring-1 ring-white/10 md:translate-x-3 md:translate-y-3 md:rounded-[1.75rem] md:rounded-br-[4rem]" />
      <div className="relative grid" aria-live={running ? "off" : "polite"}>
        {items.map((t, k) => {
          const on = k === i;
          return (
            <figure
              key={t.name}
              role="group"
              aria-roledescription="depoimento"
              aria-label={`${k + 1} de ${n}`}
              aria-hidden={!on}
              inert={!on}
              className={`relative col-start-1 row-start-1 flex flex-col overflow-hidden rounded-[1.5rem] rounded-br-[3.5rem] bg-white p-5 pb-6 text-ink shadow-lift transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:rounded-[1.75rem] md:rounded-br-[4rem] md:p-8 ${on ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute bottom-5 right-7 size-12 rotate-180 fill-line md:bottom-7 md:right-11 md:size-16"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              <blockquote className="relative flex-1 space-y-3 text-[0.94rem] leading-relaxed md:space-y-3.5 md:text-base md:leading-relaxed">
                {t.text.split("\n\n").map((para, j, all) => <p key={j}>{j === 0 && "“"}{para}{j === all.length - 1 && "”"}</p>)}
              </blockquote>
              <figcaption className="relative mt-6 flex items-center gap-3 md:mt-7">
                <Avatar name={t.name} i={k} />
                <span><span className="block font-semibold leading-tight">{t.name}</span><span className="mt-0.5 block text-sm text-muted">{t.role}</span></span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      </div>

      {n > 1 && (
        <div className="mt-8 flex items-center justify-between gap-4 md:mt-10">
          <div className="flex items-center gap-2">
            {items.map((t, k) => {
              const on = k === i;
              return (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => go(k)}
                  aria-label={`Ver depoimento ${k + 1} de ${n}: ${t.name}`}
                  aria-current={on}
                  className="group grid h-11 place-items-center"
                >
                  <span className={`relative block h-1.5 overflow-hidden rounded-full bg-white/20 transition-[width] duration-500 ${on ? "w-12" : "w-6 group-hover:bg-white/40"}`}>
                    {on && (
                      auto ? (
                        <span
                          key={i}
                          className="tprog absolute inset-0 origin-left rounded-full bg-white"
                          style={{ animationDuration: `${readMs(t.text)}ms`, animationPlayState: running ? "running" : "paused" }}
                          onAnimationEnd={() => go(i + 1)}
                        />
                      ) : <span className="absolute inset-0 rounded-full bg-white" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => go(i - 1)} aria-label="Depoimento anterior" className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white">
              <Icon name="arrow" className="size-4 rotate-180" />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Próximo depoimento" className="grid size-11 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-white">
              <Icon name="arrow" className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
