import { whatsappLinks, ctaLabel } from "@/config/site";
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
          <p className="rise text-base font-medium text-muted md:text-lg" style={d(0)}>Crescimento não é sorte. <span className="text-ink">É método.</span></p>
          <h1 className="rise mt-5 text-[clamp(2.4rem,5.1vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em]" style={d(0.05)}>
            Mais clientes pra sua empresa&nbsp;— <span className="hl">anúncios, conteúdo e site trabalhando juntos.</span>
          </h1>
          <p className="rise lead mt-6 max-w-xl" style={d(0.1)}>
            A Moody cuida das três frentes com uma estratégia só, mede cada real investido e te mostra o resultado todo mês.
          </p>
          <div className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4" style={d(0.15)}>
            <Cta href={whatsappLinks.generic} id="hero" className="!min-h-12 !px-6 !text-base">{ctaLabel}</Cta>
            <Cta href="#metodo" id="hero_metodo" variant="ghost">Conhecer o método</Cta>
          </div>
          <p className="rise mt-6 flex items-center gap-2 text-sm text-muted" style={d(0.2)}>
            <Icon name="check" className="size-4 text-ink" /> Gratuito · sem compromisso · direto com os sócios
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
