import { whatsappLinks, ctaLabel } from "@/config/site";
import { services } from "@/data/services";
import { Cta } from "./Cta";
import { Icon } from "./Icon";
import { HeroScene } from "./HeroScene";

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

        {/* Ilustração: contatos chegando de cada canal, com a origem medida */}
        <div className="rise lg:col-span-5" style={d(0.15)}>
          <HeroScene />
        </div>
      </div>
    </section>
  );
}
