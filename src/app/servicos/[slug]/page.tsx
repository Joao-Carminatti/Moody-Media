import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { serviceFaq } from "@/data/content";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";
import { TimelineH } from "@/components/TimelineH";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: `${s.title}: ${s.for} ${s.result}`, alternates: { canonical: `/servicos/${s.slug}` } } : {};
}

const h2 = "mt-6 text-3xl font-light leading-[1.1] md:text-5xl";

export default async function Service({ params }: P) {
  const { slug } = await params;
  const idx = services.findIndex((x) => x.slug === slug);
  const s = services[idx];
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const faqs = serviceFaq[s.slug] ?? [];
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.intro, provider: { "@type": "ProfessionalService", name: site.name, url: site.url }, areaServed: site.regions };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* 1. HERO: centralizado */}
      <section className="glow relative">
        <div className="mx-auto max-w-4xl px-5 pb-20 pt-16 text-center md:pb-28 md:pt-24">
          <nav aria-label="Trilha" className="label !text-[0.65rem]"><Link href="/" className="link-line">Início</Link> / Serviços / <span className="text-white">{s.title}</span></nav>
          <Reveal><p className="label mt-12">Serviço 0{idx + 1}</p></Reveal>
          <Reveal delay={0.08}><h1 className="mt-6 text-[clamp(2.3rem,5.8vw,4.5rem)] font-extralight leading-[1.07]">{s.headline} <span className="hl">{s.em}</span></h1></Reveal>
          <Reveal delay={0.16}><p className="mx-auto mt-8 max-w-2xl text-lg font-light text-white/70 md:text-xl">{s.intro}</p></Reveal>
          <Reveal delay={0.24}><div className="mt-11 flex flex-wrap items-center justify-center gap-x-9 gap-y-5"><Cta href="/contato" id={`servico_${s.slug}`}>Solicitar diagnóstico gratuito <span aria-hidden="true">→</span></Cta><Cta href="#entregaveis" id={`servico_${s.slug}_entregaveis`} variant="ghost">Ver entregáveis</Cta></div></Reveal>
          <dl className="mx-auto mt-16 grid max-w-3xl gap-6 border-t border-white/10 pt-8 text-left sm:grid-cols-3">
            <div><dt className="label !text-[0.65rem]">Para quem é</dt><dd className="mt-2 text-sm font-light text-white/85">{s.for}</dd></div>
            <div><dt className="label !text-[0.65rem]">O que você leva</dt><dd className="mt-2 text-sm font-light text-white/85">{s.result}</dd></div>
            <div><dt className="label !text-[0.65rem]">Prazo e investimento</dt><dd className="mt-2 text-sm font-light text-white/85">[DEFINIR]. Apresentados na proposta.</dd></div>
          </dl>
        </div>
      </section>

      {/* 2. PROBLEMAS: frase grande à esquerda, lista pequena à direita */}
      <section className="border-t border-white/[0.07]">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 py-24 md:py-40 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow-g">Quando faz sentido</p>
            <h2 className="mt-8 text-[clamp(2.2rem,5.4vw,4.5rem)] font-extralight leading-[1.07]">Problemas que costumamos <span className="hl">resolver.</span></h2>
          </div>
          <ul className="grid gap-7">
            {s.pains.map(([t, d], i) => (
              <li key={t} className="list-none">
                <Reveal delay={i * 0.08}>
                  <div className="border-l border-white/20 pl-5"><h3 className="text-lg font-normal">{t}</h3><p className="mt-1 text-sm font-light text-muted">{d}</p></div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. ENTREGÁVEIS: título fixo à esquerda, lista à direita */}
      <section id="entregaveis" className="scroll-mt-16 border-t border-white/[0.07] bg-ink-2/50">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:py-36 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow-g">Entregáveis</p>
            <h2 className={h2}>O que está <span className="hl">incluído.</span></h2>
            {s.note && <p className="mt-8 max-w-sm border-l border-white/25 pl-5 text-sm font-light text-white/65">{s.note}</p>}
          </div>
          <ul className="self-start border-b border-white/10">
            {s.deliverables.map(([t, d], i) => (
              <li key={t} className="list-none">
                <Reveal delay={0.04}>
                  <div className="grid gap-2 border-t border-white/10 py-8 md:grid-cols-[3.5rem_1fr]">
                    <span className="label pt-1.5">0{i + 1}</span>
                    <div><h3 className="text-2xl font-light">{t}</h3><p className="mt-2 max-w-lg font-light text-muted">{d}</p></div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. COMO FUNCIONA: fundo claro + linha do tempo que se desenha ao rolar */}
      <section className="border-t border-white/[0.07] bg-[#eceef3] text-ink">
        <div className="mx-auto max-w-6xl px-5 py-24 md:py-36">
          <p className="label !text-[#4a4f5e]">Como funciona</p>
          <h2 className={`${h2} max-w-3xl`}>Do primeiro contato ao <span className="text-[#4b5d85]">relatório.</span></h2>
          <div className="mt-20"><TimelineH steps={s.steps} light /></div>
        </div>
      </section>

      {/* 5. COMO MEDIMOS: numerais grandes ao fundo, título fixo à esquerda */}
      <section className="border-t border-white/[0.07]">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:py-36 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow-g">Como medimos</p>
            <h2 className={h2}>Indicadores no seu <span className="hl">relatório.</span></h2>
          </div>
          <ul className="grid gap-10 self-start">
            {s.metrics.map((x, i) => (
              <li key={x} className="relative min-h-[7rem] list-none">
                <span aria-hidden="true" className="pointer-events-none absolute -top-6 left-0 select-none font-display text-[8rem] font-extralight leading-none text-brand/[0.12] md:text-[10rem]">0{i + 1}</span>
                <Reveal delay={0.05}><div className="relative pt-9"><p className="max-w-md text-2xl font-light">{x}</p></div></Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. FAQ: título à esquerda, perguntas à direita */}
      {faqs.length > 0 && (
        <section className="border-t border-white/[0.07] bg-ink-2/50">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:py-36 lg:grid-cols-[1fr_1.7fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow-g">Dúvidas</p>
              <h2 className={h2}>Perguntas sobre <span className="hl">{s.title.toLowerCase()}.</span></h2>
            </div>
            <div className="self-start border-b border-white/10">
              {faqs.map((f) => (
                <details key={f.q} className="group border-t border-white/10">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-light [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden="true" className="text-2xl font-extralight leading-none text-white/50 transition-transform group-open:rotate-45">+</span></summary>
                  <p className="pb-6 font-light text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. COMBINE: centralizado, linhas com seta */}
      <section className="border-t border-white/[0.07]">
        <div className="mx-auto max-w-5xl px-5 py-24 text-center md:py-36">
          <p className="eyebrow-g">Combine</p>
          <h2 className={`${h2} mx-auto max-w-3xl`}>Funciona melhor <span className="hl">junto.</span></h2>
          <div className="mt-14 border-b border-white/10 text-left">
            {others.map((o) => (
              <Link key={o.slug} href={`/servicos/${o.slug}`} className="group flex items-center justify-between gap-6 border-t border-white/10 py-8 transition-colors hover:bg-white/[0.025] md:px-3">
                <div><h3 className="text-2xl font-light">{o.title}</h3><p className="mt-1 text-sm font-light text-muted">{o.for}</p></div>
                <span aria-hidden="true" className="text-2xl font-extralight text-white/50 transition-transform group-hover:translate-x-2 group-hover:text-white">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA FINAL: quase tela cheia */}
      <section className="glow relative flex min-h-[80svh] flex-col items-center justify-center border-t border-white/[0.07] px-5 py-28 text-center">
        <p className="eyebrow-g">Próximo passo</p>
        <h2 className="mx-auto mt-8 max-w-5xl text-[clamp(2.6rem,7vw,6rem)] font-extralight leading-[1.04]">Vamos conversar sobre <span className="hl">{s.title.toLowerCase()}?</span></h2>
        <p className="mx-auto mt-8 max-w-xl text-lg font-light text-muted">O diagnóstico é gratuito e sem compromisso. Você sai com um plano claro, mesmo que decida não contratar.</p>
        <div className="mt-12"><Cta href="/contato" id={`servico_${s.slug}_final`}>Solicitar diagnóstico gratuito <span aria-hidden="true">→</span></Cta></div>
      </section>
    </main>
  );
}