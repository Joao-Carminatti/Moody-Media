"use client";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "./Avatar";
import { Icon } from "./Icon";

type T = { name: string; role: string; text: string };

// Carrossel de depoimentos: um cartão por vez, troca sozinho.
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
      className="max-w-4xl"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocus(false); }}
    >
      <div className="grid" aria-live={running ? "off" : "polite"}>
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
              className={`panel spot col-start-1 row-start-1 flex flex-col p-6 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:p-12 ${on ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
            >
              <blockquote className="flex-1 space-y-3.5 text-[0.98rem] leading-relaxed text-ink md:space-y-4 md:text-xl md:leading-relaxed">
                {t.text.split("\n\n").map((para, j, all) => <p key={j}>{j === 0 && "“"}{para}{j === all.length - 1 && "”"}</p>)}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5 md:mt-8 md:pt-6">
                <Avatar name={t.name} i={k} />
                <span><span className="block font-semibold leading-tight">{t.name}</span><span className="mt-0.5 block text-sm text-muted">{t.role}</span></span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {n > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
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
                  <span className={`relative block h-1.5 overflow-hidden rounded-full bg-line-strong transition-[width] duration-500 ${on ? "w-12" : "w-6 group-hover:bg-muted"}`}>
                    {on && (
                      auto ? (
                        <span
                          key={i}
                          className="tprog absolute inset-0 origin-left rounded-full bg-ink"
                          style={{ animationDuration: `${readMs(t.text)}ms`, animationPlayState: running ? "running" : "paused" }}
                          onAnimationEnd={() => go(i + 1)}
                        />
                      ) : <span className="absolute inset-0 rounded-full bg-ink" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => go(i - 1)} aria-label="Depoimento anterior" className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink/40">
              <Icon name="arrow" className="size-4 rotate-180" />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Próximo depoimento" className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink/40">
              <Icon name="arrow" className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
