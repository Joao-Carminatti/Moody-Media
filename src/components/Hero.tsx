import Link from "next/link";
import { site, whatsappLinks, ctaLabel } from "@/config/site";
import { services } from "@/data/services";
import { Cta } from "./Cta";
import { Avatar } from "./Avatar";
import { Icon } from "./Icon";
import { WhatsAppLink } from "./WhatsAppLink";

// Frente de cada sócio, resumida das bios em config/site.ts
const focus = ["Sites e automações", "Tráfego pago"];
const words = ["Medir", "Otimizar", "Escalar"];
const d = (n: number) => ({ "--d": `${n}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="grid-fade absolute inset-0 -z-10 opacity-70" />
      <div className="container-x grid min-h-[calc(100svh-5rem)] items-center gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-7">
          <h1 className="rise text-[clamp(3rem,8.4vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.045em]" style={d(0.05)}>
            Crescimento não é <span className="hl">sorte.</span>
          </h1>
          <p className="rise lead mt-7 max-w-xl" style={d(0.1)}>
            É método aplicado a presença, anúncios e site: planejado, medido e ajustado todo mês.
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={d(0.15)}>
            <Cta href={whatsappLinks.generic} id="hero" className="!min-h-12 !px-6 !text-base">{ctaLabel}</Cta>
            <Cta href="#metodo" id="hero_metodo" variant="ghost">Conhecer o método</Cta>
          </div>
          <p className="rise mt-6 flex items-center gap-2 text-sm text-muted" style={d(0.2)}>
            <Icon name="check" className="size-4 text-ink" /> Gratuito · sem compromisso · direto com os sócios
          </p>
          <p className="rise mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 text-sm font-medium text-ink/80" style={d(0.25)}>
            <span className="sr-only">Tráfego pago · Social media · Websites</span>
            {services.map((s) => <span key={s.slug} aria-hidden="true" className="inline-flex items-center gap-2"><Icon name={s.slug} className="size-4 text-muted" />{s.title}</span>)}
          </p>
        </div>

        {/* Painel dos sócios: quem você encontra do outro lado */}
        <div className="rise lg:col-span-5" style={d(0.15)}>
          <div className="panel spot relative p-2 !shadow-[var(--shadow-lift)]">
            <div className="rounded-[0.6rem] border border-line bg-canvas/60 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">Sócios</p>
                <p className="flex items-center gap-2 text-xs text-muted"><span className="live-dot size-2 rounded-full" aria-hidden="true" />Atendimento direto</p>
              </div>
              <ul className="mt-5 grid gap-3">
                {site.partners.map((p, i) => (
                  <li key={p.name} className="flex items-center gap-3.5 rounded-xl border border-line bg-white p-3.5">
                    <Avatar name={p.name} i={i} />
                    <div className="min-w-0">
                      <p className="truncate font-semibold leading-tight">{p.name}</p>
                      <p className="mt-0.5 text-sm text-muted">{p.role} · {focus[i]}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                <WhatsAppLink href={whatsappLinks.generic} cta="hero_socios" label="WhatsApp" className="btn btn-dark w-full"><Icon name="chat" className="size-4" />WhatsApp</WhatsAppLink>
                <Link href="/sobre" className="btn btn-outline w-full">Quem está por trás</Link>
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 px-4 pb-2 pt-3.5">
              <p className="text-sm text-muted">
                <span className="sr-only">Medir, otimizar, escalar.</span>
                <span aria-hidden="true">{words.map((w, i) => <span key={w} className="cycle font-medium" style={d(i * 3)}>{w}{i < 2 ? ", " : "."}{" "}</span>)}</span>
              </p>
              <div className="flex w-20 gap-1.5" aria-hidden="true">{words.map((w, i) => <i key={w} className="block h-1 flex-1 overflow-hidden rounded-full bg-line"><i className="cycle-bar block h-full w-full rounded-full" style={d(i * 3)} /></i>)}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
