"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Avatar } from "./Avatar";
import { Icon } from "./Icon";

type T = { name: string; role: string; text: string };

// Carrossel de depoimentos (para a faixa escura da home): um cartão por vez, troca sozinho.
// O tempo de cada cartão acompanha o tamanho do texto, e a barra no indicador ativo mostra quanto falta.
// Pausa com o mouse em cima, com foco do teclado, fora da tela ou com a aba oculta.
// Com prefers-reduced-motion não troca sozinho (navegação só pelas setas e indicadores).
// Todos os cartões ficam empilhados na mesma célula do grid: a altura é a do mais alto, sem pulo de layout.
// Os textos mais curtos crescem (fitText) até preencher o mesmo espaço do mais longo, sem cartão com sobra em branco.
const readMs = (text: string) => Math.min(16000, Math.max(8000, text.length * 32));
const MAX_SCALE = 1.45;
// useLayoutEffect só no navegador (no servidor vira useEffect, sem aviso).
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Para cada depoimento, acha (busca binária) o maior tamanho de letra que ainda cabe na área do texto.
// Primeiro volta todos ao tamanho base: o mais longo define a altura do cartão; os demais crescem até ela.
function fitText(els: (HTMLDivElement | null)[]) {
  const list = els.filter((e): e is HTMLDivElement => !!e);
  list.forEach((el) => (el.style.fontSize = "1em"));
  for (const el of list) {
    const box = (el.parentElement as HTMLElement).clientHeight - 2;
    let lo = 1, hi = MAX_SCALE;
    for (let k = 0; k < 9; k++) {
      const mid = (lo + hi) / 2;
      el.style.fontSize = `${mid}em`;
      if (el.offsetHeight <= box) lo = mid; else hi = mid;
    }
    el.style.fontSize = `${lo}em`;
  }
}

export function TestimonialCarousel({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reduce, setReduce] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const fits = useRef<(HTMLDivElement | null)[]>([]);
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

  // Reajusta ao montar, quando a fonte termina de carregar e quando a largura muda.
  useIsoLayoutEffect(() => {
    const run = () => fitText(fits.current);
    run();
    document.fonts?.ready.then(run);
    let w = root.current?.offsetWidth;
    const ro = new ResizeObserver(() => {
      const nw = root.current?.offsetWidth;
      if (nw !== w) { w = nw; run(); }
    });
    if (root.current) ro.observe(root.current);
    return () => ro.disconnect();
  }, [items]);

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
        <div aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[1.5rem] rounded-br-[3.5rem] bg-white/[0.08] ring-1 ring-white/10 md:translate-x-3 md:translate-y-3 md:rounded-[1.75rem] md:rounded-br-[3.25rem]" />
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
              className={`relative col-start-1 row-start-1 flex flex-col overflow-hidden rounded-[1.5rem] rounded-br-[3.5rem] bg-white p-5 text-ink shadow-lift transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:rounded-[1.75rem] md:rounded-br-[3.25rem] md:p-7 ${on ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute bottom-5 right-6 size-10 rotate-180 fill-line md:bottom-6 md:right-9 md:size-14"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              <blockquote className="relative min-h-0 flex-1 text-[0.9rem] leading-relaxed md:text-[0.95rem] md:leading-relaxed">
                <div ref={(el) => { fits.current[k] = el; }} className="space-y-[0.75em]">
                  {t.text.split("\n\n").map((para, j, all) => <p key={j}>{j === 0 && "“"}{para}{j === all.length - 1 && "”"}</p>)}
                </div>
              </blockquote>
              <figcaption className="relative mt-5 flex items-center gap-3 md:mt-6">
                <Avatar name={t.name} i={k} size="size-10 text-sm" />
                <span><span className="block font-semibold leading-tight">{t.name}</span><span className="mt-0.5 block text-sm text-muted">{t.role}</span></span>
              </figcaption>
            </figure>
          );
        })}
      </div>
      </div>

      {n > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4 md:mt-8">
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
