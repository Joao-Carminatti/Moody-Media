import Link from "next/link";
import { site, hasEmail } from "@/config/site";
import { services, process as steps, faq } from "@/data/services";
import { stats, testimonials, why } from "@/data/content";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { ClosingCta } from "@/components/ClosingCta";
import { TimelineH } from "@/components/TimelineH";
import { Faq } from "@/components/Faq";
import { Avatar } from "@/components/Avatar";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { Icon } from "@/components/Icon";

export default function Home() {
  const ld = [
    { "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, ...(hasEmail && { email: site.email }) },
    { "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, description: site.description, url: site.url, areaServed: "BR" },
  ];
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Hero />

      {stats.length > 0 && (
        <section className="container-x grid gap-6 border-t border-line py-16 md:grid-cols-4">
          {stats.map((s) => <Counter key={s.label} {...s} />)}
        </section>
      )}

      {/* SERVIÇOS */}
      <section id="servicos" className="section scroll-mt-20 border-t border-line">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="h2 lg:col-span-7">Três frentes. <span className="hl">Uma estratégia.</span></h2>
            <p className="lead lg:col-span-5">Conteúdo, anúncios e site pensados juntos, com as mesmas metas e o mesmo relatório.</p>
          </div>
          <Reveal className="mt-14" y={24}>
            <ul className="panel divide-y divide-line overflow-hidden">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicos/${s.slug}`} className="spot group grid gap-5 p-6 transition-colors hover:bg-canvas/70 md:grid-cols-12 md:items-center md:gap-8 md:p-9">
                    <div className="flex items-center gap-4 md:col-span-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-canvas text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white"><Icon name={s.slug} className="size-5" /></span>
                      <h3 className="text-[1.75rem] tracking-[-0.035em] md:text-4xl">{s.title}</h3>
                    </div>
                    <div className="md:col-span-6">
                      <p className="text-[1.05rem] text-ink">Para {s.for.charAt(0).toLowerCase() + s.for.slice(1)}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">{s.includes.map((x) => <li key={x} className="text-balance rounded-[1rem] border border-line bg-white px-3 py-1 text-[0.82rem] text-muted">{x}</li>)}</ul>
                    </div>
                    <span className="hidden justify-self-end md:col-span-2 md:flex" aria-hidden="true">
                      <span className="grid size-11 place-items-center rounded-full border border-line text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:border-ink"><Icon name="arrow" className="size-4" /></span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* DEPOIMENTOS: só depoimentos reais (src/data/content.ts → testimonials) */}
      <section id="depoimentos" className="on-dark ink-band section relative scroll-mt-20 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 h-96 w-[40rem] rounded-full bg-white/[0.05] blur-3xl" />
        <div className="container-x relative">
          {testimonials.length > 0 ? (
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div className="lg:order-2 lg:col-span-5">
                <p className="flex items-center gap-2.5 text-sm font-medium text-white/60"><span aria-hidden="true" className="live-dot size-2 rounded-full" />Depoimentos</p>
                <h2 className="h2 mt-5">O que dizem <span className="hl">os clientes.</span></h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">Empresas que já trabalham com a {site.name} contam, com as próprias palavras, como foi a parceria.</p>
              </div>
              <Reveal className="lg:order-1 lg:col-span-7"><div className="max-w-xl"><TestimonialCarousel items={testimonials} /></div></Reveal>
            </div>
          ) : (
            <>
              <h2 className="h2 max-w-3xl">O que dizem <span className="hl">os clientes.</span></h2>
              <div className="mt-14 rounded-card border border-dashed border-white/20 px-6 py-14 text-center md:py-20">
                <p className="mx-auto max-w-md text-white/60">Em breve, os depoimentos dos nossos clientes aparecem aqui.</p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* SÓCIOS: quem atende você */}
      <section className="section border-t border-line bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="h2 lg:sticky lg:top-28">Quem está por trás da {site.name} <span className="hl">e como trabalhamos.</span></h2>
          </div>
          <div className="grid gap-5 lg:col-span-8 md:grid-cols-2">
            {site.partners.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <article className="spot flex h-full flex-col rounded-card border border-line bg-canvas p-6 md:p-7">
                  <div className="flex items-center gap-4">
                    <Avatar name={p.name} photo={p.photo} i={i} size="size-14 text-base" />
                    <div>
                      <h3 className="text-lg leading-tight tracking-[-0.02em]">{p.name}</h3>
                      <p className="mt-0.5 text-sm text-muted">{p.role}</p>
                    </div>
                  </div>
                  <p className="mt-5 flex-1 leading-relaxed text-muted">{p.bio.split("\n\n")[0]}</p>
                  <Link href="/sobre" className="link-line mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold">Conheça os sócios <Icon name="arrow" className="size-3.5" /></Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MÉTODO: faixa escura com linha do tempo desenhada ao rolar */}
      <section id="metodo" className="on-dark ink-band section scroll-mt-20 relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl" />
        <div className="container-x relative">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="h2 lg:col-span-7">Do diagnóstico à <span className="hl">otimização.</span></h2>
            <p className="text-lg leading-relaxed text-white/60 lg:col-span-5">{site.tagline}.</p>
          </div>
          <div className="mt-16 md:mt-20"><TimelineH steps={steps} dark /></div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="section">
        <div className="container-x">
          <h2 className="h2 max-w-3xl">O que nos <span className="hl">diferencia.</span></h2>
          <Reveal className="mt-14" y={24}>
          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2">
            {why.map(([t, d, tech]) => (
              <div key={t} className="spot h-full bg-white p-7 md:p-10">
                <h3 className="text-xl tracking-[-0.025em] md:text-2xl">{t}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted">{d}</p>
                {tech && <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{tech}</p>}
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-line">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="h2">Antes de você <span className="hl">perguntar.</span></h2>
              <p className="mt-6 text-muted">Prefere falar direto? <Link href="/contato" className="link-line font-semibold text-ink">Fale com a gente</Link>.</p>
            </div>
          </div>
          <div className="lg:col-span-8"><Faq items={faq} /></div>
        </div>
      </section>

      {/* CTA FINAL */}
      <ClosingCta title="Vamos descobrir a sua" em="oportunidade?" lead="Peça um diagnóstico gratuito e saia com um plano claro, sem compromisso." id="cta_final">
        <div className="mt-10 flex items-center justify-center gap-3 text-sm text-white/65">
          <span className="flex -space-x-1">{site.partners.map((p, i) => <Avatar key={p.name} name={p.name} photo={p.photo} i={i} size="size-8 text-[0.7rem] !ring-ink" />)}</span>
          Gratuito · sem compromisso · direto com os sócios
        </div>
      </ClosingCta>
    </main>
  );
}
