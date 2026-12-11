"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

// Ilustração 3D do hero: um celular mostra a jornada do cliente que a Moody monta.
// Anúncio no Instagram → visita ao site → conversa no WhatsApp, e o contato chega com a origem medida.
// Só CSS 3D (leve no celular). Pausa fora da tela; com movimento reduzido fica parado na conversa.

const steps = [
  { label: "Anúncio", long: "Vê o anúncio", icon: "social-media", ms: 2800 },
  { label: "Site", long: "Visita o site", icon: "websites", ms: 2800 },
  { label: "WhatsApp", long: "Chama no WhatsApp", icon: "chat", ms: 4400 },
] as const;

// Tamanhos de texto relativos ao quadro, com mínimo legível (classes literais para o Tailwind).
const T: Record<string, string> = {
  "1.8": "text-[max(1.8cqw,0.5rem)]", "1.9": "text-[max(1.9cqw,0.5rem)]", "2": "text-[max(2cqw,0.54rem)]",
  "2.1": "text-[max(2.1cqw,0.56rem)]", "2.3": "text-[max(2.3cqw,0.6rem)]", "2.6": "text-[max(2.6cqw,0.62rem)]",
};

export function HeroScene() {
  const [step, setStep] = useState(0);
  const [loop, setLoop] = useState(0);
  const [still, setStill] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); setStep(2); return; }
    let s = 0, t: ReturnType<typeof setTimeout> | null = null, visible = false;
    const next = () => {
      t = setTimeout(() => {
        s = (s + 1) % steps.length;
        setStep(s);
        if (s === 0) setLoop((n) => n + 1);
        next();
      }, steps[s].ms);
    };
    const run = () => { if (!t && visible && !document.hidden) next(); };
    const stop = () => { if (t) { clearTimeout(t); t = null; } };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) run(); else stop(); });
    if (ref.current) io.observe(ref.current);
    const onVis = () => (document.hidden ? stop() : run());
    document.addEventListener("visibilitychange", onVis);

    // Inclinação leve seguindo o ponteiro (só mouse/trackpad).
    const el = ref.current;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--py", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
      el.style.setProperty("--px", `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
    };
    const onLeave = () => { el?.style.setProperty("--py", "0deg"); el?.style.setProperty("--px", "0deg"); };
    if (fine && el) { el.addEventListener("pointermove", onMove); el.addEventListener("pointerleave", onLeave); }
    return () => {
      stop(); io.disconnect(); document.removeEventListener("visibilitychange", onVis);
      if (el) { el.removeEventListener("pointermove", onMove); el.removeEventListener("pointerleave", onLeave); }
    };
  }, []);

  // Posição de cada tela: a atual no centro, a anterior saindo à esquerda, a próxima esperando à direita.
  const pos = (i: number) => (i === step ? "translate-x-0 opacity-100" : i < step ? "-translate-x-[35%] opacity-0" : "translate-x-[35%] opacity-0");
  const k = `${loop}-${step}`; // reinicia as animações internas a cada passagem

  return (
    <div ref={ref} className="panel spot relative p-2 !shadow-[var(--shadow-lift)]">
      <div
        role="img"
        aria-label="Ilustração 3D: um celular mostra a jornada do cliente: vê o anúncio no Instagram, visita o site e chama no WhatsApp; o contato chega com a origem marcada."
        className="scene @container relative aspect-square overflow-hidden rounded-[0.6rem] border border-line bg-canvas/60 [perspective:1400px]"
      >
        <div aria-hidden="true" className="absolute inset-0 [transform-style:preserve-3d]">
          <div
            className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] [transform-style:preserve-3d]"
            style={{ transform: "rotateX(var(--px, 0deg)) rotateY(var(--py, 0deg))" }}
          >
            {/* Sombra no chão */}
            <div className="absolute bottom-[5%] left-[13%] h-[7%] w-[40%] rounded-[50%] bg-ink/25 blur-[2.5cqw]" />

            {/* Celular */}
            <div className={`phone ${still ? "" : "sway"} absolute left-[12%] top-[7%] h-[84%] w-[42%] [transform-style:preserve-3d]`}>
              {/* Espessura: camadas atrás da frente */}
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="absolute inset-0 rounded-[6.5cqw] bg-ink-3" style={{ transform: `translateZ(${-n * 0.55}cqw)` }} />
              ))}
              <div className="absolute inset-0 rounded-[6.5cqw] bg-ink p-[1.6cqw] shadow-[0_3cqw_6cqw_-2cqw_rgba(12,14,19,0.35)]">
                <div className="relative size-full overflow-hidden rounded-[5cqw] bg-white">
                  {/* Barra de status */}
                  <div className={`flex items-center justify-between px-[4cqw] pt-[2.4cqw] ${T["1.9"]} font-semibold text-ink`}>
                    <span className="tabular">9:41</span>
                    <span className="h-[2.2cqw] w-[11cqw] rounded-full bg-ink" />
                    <span className="flex gap-[0.6cqw]"><i className="h-[1.6cqw] w-[2.6cqw] rounded-[0.4cqw] bg-ink" /></span>
                  </div>

                  {/* Tela 1: anúncio no Instagram */}
                  <div className={`absolute inset-x-0 bottom-0 top-[8%] px-[3cqw] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${pos(0)}`}>
                    <div className="flex items-center gap-[1.6cqw] py-[2cqw]">
                      <span className="size-[5cqw] rounded-full bg-ink" />
                      <span className="leading-tight">
                        <span className={`block ${T["2.1"]} font-semibold text-ink`}>Sua empresa</span>
                        <span className={`block ${T["1.8"]} text-muted`}>Patrocinado</span>
                      </span>
                    </div>
                    <div className="relative grid aspect-square place-items-center overflow-hidden rounded-[2cqw] bg-canvas">
                      <span className="absolute left-[14%] top-[16%] size-[34%] rounded-[2cqw] bg-ink/10" />
                      <span className="absolute bottom-[14%] right-[12%] size-[46%] rounded-full bg-ink/15" />
                      <span className="relative size-[34%] rotate-12 rounded-[2.4cqw] bg-ink" />
                    </div>
                    <div className="relative mt-[2.4cqw]">
                      <span className={`flex items-center justify-between rounded-[1.4cqw] bg-ink px-[2.6cqw] py-[1.8cqw] ${T["2.1"]} font-semibold text-white`}>
                        Saiba mais <Icon name="arrow" className="size-[1.1em]" />
                      </span>
                      {step === 0 && !still && <span key={k} className="tap absolute right-[18%] top-1/2" />}
                    </div>
                    <div className="mt-[2.4cqw] grid gap-[1.2cqw]">
                      <span className="h-[1.4cqw] w-4/5 rounded-full bg-ink/12" />
                      <span className="h-[1.4cqw] w-3/5 rounded-full bg-ink/8" />
                    </div>
                  </div>

                  {/* Tela 2: site */}
                  <div className={`absolute inset-x-0 bottom-0 top-[8%] px-[3cqw] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${pos(1)}`}>
                    <div className={`mt-[1.6cqw] truncate rounded-full bg-canvas px-[2.4cqw] py-[1.2cqw] text-center ${T["1.8"]} text-muted`}>suaempresa.com.br</div>
                    <div className="mt-[5cqw] grid gap-[1.6cqw]">
                      <span className="h-[3cqw] w-[90%] rounded-[0.8cqw] bg-ink" />
                      <span className="h-[3cqw] w-[65%] rounded-[0.8cqw] bg-ink" />
                    </div>
                    <div className="mt-[3cqw] grid gap-[1.2cqw]">
                      <span className="h-[1.4cqw] w-full rounded-full bg-ink/12" />
                      <span className="h-[1.4cqw] w-[85%] rounded-full bg-ink/12" />
                      <span className="h-[1.4cqw] w-[60%] rounded-full bg-ink/8" />
                    </div>
                    <div className="relative mt-[4cqw]">
                      <span className="flex items-center justify-center gap-[1.2cqw] whitespace-nowrap rounded-full bg-ink px-[2cqw] py-[1.9cqw] text-[max(2cqw,0.5rem)] font-semibold text-white">
                        <Icon name="chat" className="size-[1.1em]" />Chamar no WhatsApp
                      </span>
                      {step === 1 && !still && <span key={k} className="tap absolute left-1/2 top-1/2" />}
                    </div>
                    <div className="mt-[4cqw] grid grid-cols-2 gap-[2cqw]">
                      <span className="aspect-[4/3] rounded-[1.6cqw] bg-canvas" />
                      <span className="aspect-[4/3] rounded-[1.6cqw] bg-canvas" />
                    </div>
                  </div>

                  {/* Tela 3: conversa no WhatsApp */}
                  <div className={`absolute inset-x-0 bottom-0 top-[8%] flex flex-col transition-[transform,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${pos(2)}`}>
                    <div className="flex items-center gap-[1.6cqw] border-b border-line px-[3cqw] py-[2cqw]">
                      <span className="size-[5cqw] rounded-full bg-ink" />
                      <span className="leading-tight">
                        <span className={`block ${T["2.1"]} font-semibold text-ink`}>Sua empresa</span>
                        <span className={`block ${T["1.8"]} text-muted`}>online</span>
                      </span>
                    </div>
                    <div key={k} className="flex flex-1 flex-col gap-[2cqw] bg-canvas px-[2.6cqw] py-[3cqw]">
                      <p className={`${still ? "" : "msg"} ml-auto max-w-[85%] rounded-[2cqw] rounded-br-[0.6cqw] bg-brand-soft px-[2.4cqw] py-[1.8cqw] ${T["2"]} leading-snug text-ink`} style={{ animationDelay: "0.5s" }}>
                        Olá! Vi o anúncio e quero saber mais.
                        <span className="mt-[0.6cqw] flex justify-end text-ink/50"><Icon name="check" className="size-[1em]" /><Icon name="check" className="-ml-[0.6em] size-[1em]" /></span>
                      </p>
                      <p className={`${still ? "" : "msg"} mr-auto max-w-[80%] rounded-[2cqw] rounded-bl-[0.6cqw] border border-line bg-white px-[2.4cqw] py-[1.8cqw] ${T["2"]} leading-snug text-ink`} style={{ animationDelay: "1.7s" }}>
                        Oi! Que bom, já te explico.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Passos da jornada, flutuando à frente do celular */}
            <ol className="absolute right-[5%] top-[12%] grid w-[33%] @max-md:w-[30%] gap-[2.2cqw] [transform-style:preserve-3d]">
              {steps.map((s, i) => (
                <li
                  key={s.label}
                  className={`flex items-center gap-[1.6cqw] rounded-[2cqw] border p-[1.8cqw] shadow-[var(--shadow-panel)] transition-[background-color,color,border-color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${step === i ? "border-ink bg-ink text-white" : "border-line bg-white text-ink"}`}
                  style={{ transform: `translateZ(${step === i ? 9 : 4}cqw)` }}
                >
                  <span className={`grid size-[5.4cqw] shrink-0 place-items-center rounded-[1.4cqw] ${step === i ? "bg-white/15" : "bg-canvas"} ${T["2.6"]}`}><Icon name={s.icon} className="size-[1em]" /></span>
                  <span className={`min-w-0 truncate ${T["2.3"]} font-semibold`}><span className="@max-md:hidden">{s.long}</span><span className="@md:hidden">{s.label}</span></span>
                </li>
              ))}
            </ol>

            {/* O contato chega com a origem medida */}
            {step === 2 && (
              <div key={k} className={`${still ? "" : "lead-in"} absolute bottom-[10%] right-[4%] flex w-[40%] items-center gap-[1.6cqw] rounded-[2cqw] border border-line bg-white p-[2cqw] shadow-[var(--shadow-lift)]`} style={{ transform: "translateZ(14cqw)", animationDelay: "2.2s" }}>
                <span className={`grid size-[5.4cqw] shrink-0 place-items-center rounded-[1.4cqw] bg-ink text-white ${T["2.6"]}`}><Icon name="check" className="size-[1em]" /></span>
                <span className="min-w-0 leading-tight">
                  <span className={`block truncate ${T["2.3"]} font-semibold text-ink`}>Novo contato</span>
                  <span className={`block truncate ${T["2"]} text-muted`}><span className="@max-md:hidden">via anúncio no Instagram</span><span className="@md:hidden">via Instagram</span></span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Passo atual da jornada */}
      <div className="flex items-center justify-between gap-4 px-4 pb-2 pt-3.5">
        <p className="text-sm text-muted">
          <span className="sr-only">Anúncio, site, WhatsApp.</span>
          <span aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.label} className={`font-medium transition-colors duration-500 ${step === i ? "text-ink" : "text-faint"}`}>{s.label}{i < 2 ? " → " : ""}</span>
            ))}
          </span>
        </p>
        <div className="flex w-20 gap-1.5" aria-hidden="true">
          {steps.map((s, i) => (
            <i key={s.label} className="block h-1 flex-1 overflow-hidden rounded-full bg-line">
              <i className={`block h-full w-full origin-left rounded-full bg-ink transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${step >= i ? "scale-x-100" : "scale-x-0"}`} />
            </i>
          ))}
        </div>
      </div>
    </div>
  );
}
