import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site, serviceWhatsapp, ctaLabel } from "@/config/site";
import { services } from "@/data/services";
import { serviceFaq, serviceTerms } from "@/data/content";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";
import { TimelineH } from "@/components/TimelineH";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/PageHeader";
import { ClosingCta } from "@/components/ClosingCta";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: `${s.title}: ${s.for} ${s.result}`, alternates: { canonical: `/servicos/${s.slug}` } } : {};
}

export default async function Service({ params }: P) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  const faqs = serviceFaq[s.slug] ?? [];
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.intro, provider: { "@type": "ProfessionalService", name: site.name, url: site.url }, areaServed: "BR" };
  const wa = serviceWhatsapp(s.slug);

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <PageHeader eyebrow={s.title} title={s.headline} em={s.em} lead={s.intro} bg={`/servicos/${s.slug}.jpg`}>
        <Reveal delay={0.16}>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Cta href={wa} id={`servico_${s.slug}`} className="!min-h-12 !px-6 !text-base">{ctaLabel}</Cta>
            <Cta href="#entregaveis" id={`servico_${s.slug}_entregaveis`} variant="ghost">Ver entregáveis</Cta>
          </div>
        </Reveal>
        <dl className="panel mt-14 grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-5 md:p-6"><dt className="text-sm text-muted">Para quem é</dt><dd className="mt-1.5 font-medium">{s.for}</dd></div>
          <div className="p-5 md:p-6"><dt className="text-sm text-muted">O que você leva</dt><dd className="mt-1.5 font-medium">{s.result}</dd></div>
          <div className="p-5 md:p-6"><dt className="text-sm text-muted">Prazo e investimento</dt><dd className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/85">{serviceTerms[s.slug]}</dd></div>
        </dl>
      </PageHeader>

      {/* PROBLEMAS */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-5">Problemas que costumamos <span className="hl">resolver.</span></h2>
          <ul className="grid gap-4 lg:col-span-7">
            {s.pains.map(([t, d], i) => (
              <li key={t}>
                <Reveal delay={i * 0.06}>
                  <div className="panel spot flex gap-4 p-5 md:p-6">
                    <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-line text-muted"><Icon name="plus" className="size-3.5 rotate-45" /></span>
                    <div><h3 className="text-lg tracking-[-0.02em]">{t}</h3><p className="mt-1 leading-relaxed text-muted">{d}</p></div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ENTREGÁVEIS */}
      <section id="entregaveis" className="section scroll-mt-20 border-t border-line bg-white">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="h2 lg:col-span-7">O que está <span className="hl">incluído.</span></h2>
            {s.note && <p className="rounded-card border border-line bg-canvas p-5 text-sm leading-relaxed text-muted lg:col-span-5">{s.note}</p>}
          </div>
          <Reveal className="mt-14" y={24}>
          <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {s.deliverables.map(([t, d]) => (
              <li key={t} className="bg-white">
                <div>
                  <div className="spot h-full p-6 md:p-8">
                    <h3 className="text-lg tracking-[-0.02em]">{t}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{d}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          </Reveal>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="on-dark ink-band section">
        <div className="container-x">
          <h2 className="h2 max-w-3xl">Do primeiro contato ao <span className="hl">relatório.</span></h2>
          <div className="mt-16 md:mt-20"><TimelineH steps={s.steps} dark /></div>
        </div>
      </section>

      {/* COMO MEDIMOS */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-5">Indicadores no seu <span className="hl">relatório.</span></h2>
          <ul className="panel divide-y divide-line lg:col-span-7">
            {s.metrics.map((x) => (
              <li key={x} className="flex items-center gap-4 p-5 md:px-7">
                <Icon name="trafego-pago" className="size-5 shrink-0 text-muted" />
                <span className="text-[1.05rem] font-medium">{x}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="section border-t border-line bg-white">
          <div className="container-x grid gap-12 lg:grid-cols-12">
            <h2 className="h2 lg:col-span-4">Perguntas sobre <span className="hl">{s.title.toLowerCase()}.</span></h2>
            <div className="lg:col-span-8"><Faq items={faqs} /></div>
          </div>
        </section>
      )}

      {/* COMBINE */}
      <section className="section border-t border-line">
        <div className="container-x">
          <h2 className="h2 max-w-3xl">Funciona melhor <span className="hl">junto.</span></h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/servicos/${o.slug}`} className="panel spot group flex items-center justify-between gap-6 p-6 transition-shadow hover:shadow-[var(--shadow-lift)] md:p-7">
                <div className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-canvas"><Icon name={o.slug} className="size-5" /></span>
                  <div><h3 className="text-xl tracking-[-0.025em]">{o.title}</h3><p className="mt-0.5 text-sm text-muted">{o.for}</p></div>
                </div>
                <Icon name="arrow" className="size-5 shrink-0 text-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title="Vamos conversar sobre" em={`${s.title.toLowerCase()}?`} lead="O diagnóstico é gratuito e sem compromisso. Você sai com um plano claro, mesmo que decida não contratar." id={`servico_${s.slug}_final`} href={wa} />
    </main>
  );
}

