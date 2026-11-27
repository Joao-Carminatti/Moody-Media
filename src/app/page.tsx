import Link from "next/link";
import { site } from "@/config/site";
import { services, process as steps, faq } from "@/data/services";
import { stats, cases, testimonials, why } from "@/data/content";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { Cta } from "@/components/Cta";
import { CaseCard } from "@/components/CaseCard";
import { TimelineH } from "@/components/TimelineH";

const h2 = "mt-6 text-3xl font-light leading-[1.1] md:text-5xl";
const problems = [
  ["Presença sem direção", "Postar todo dia sem estratégia gera alcance, mas não gera cliente."],
  ["Anúncio sem medição", "Sem rastreamento correto, você otimiza no escuro e paga pelo clique errado."],
  ["Site que não converte", "O clique chega, mas uma página lenta ou confusa deixa a venda escapar."],
];

export default function Home() {
  const ld = [
    { "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, email: site.email },
    { "@context": "https://schema.org", "@type": "ProfessionalService", name: site.name, description: site.description, url: site.url, areaServed: site.regions },
  ];
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Hero />

      {stats.length > 0 && (
        <section className="mx-auto grid max-w-5xl gap-6 border-t border-white/[0.07] px-5 py-16 md:grid-cols-4">
          {stats.map((s) => <Counter key={s.label} {...s} />)}
        </section>
      )}

      {/* 1. MANIFESTO: texto grande à esquerda, lista pequena à direita */}
      <section className="border-t border-white/[0.07]">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 py-28 md:py-44 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <p className="label">O problema</p>
            <h2 className="mt-8 text-[clamp(2.4rem,6vw,5rem)] font-extralight leading-[1.06]">
              Você não precisa de mais posts. Precisa de um <span className="hl">sistema.</span>
            </h2>
          </div>
          <ul className="grid gap-7">
            {problems.map(([t, d], i) => (
              <li key={t} className="list-none">
                <Reveal delay={i * 0.08}>
                  <div className="border-l border-white/20 pl-5">
                    <h3 className="text-lg font-normal">{t}</h3>
                    <p className="mt-1 text-sm font-light text-muted">{d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2. SERVIÇOS: título fixo à esquerda, linhas grandes à direita */}
      <section id="servicos" className="border-t border-white/[0.07] bg-ink-2/50">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:py-36 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="label">Serviços</p>
            <h2 className={h2}>Três frentes. <span className="hl">Uma estratégia.</span></h2>
            <p className="mt-6 max-w-sm font-light text-muted">Conteúdo, anúncios e site pensados juntos, com as mesmas metas e o mesmo relatório.</p>
          </div>
          <div className="self-start border-b border-white/10">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link href={`/servicos/${s.slug}`} className="group block border-t border-white/10 py-10 transition-colors hover:bg-white/[0.03] md:px-4">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <span className="label !text-[0.65rem]">0{i + 1}</span>
                      <h3 className="mt-3 text-4xl font-extralight md:text-5xl">{s.title}</h3>
                      <p className="mt-4 max-w-md font-light text-muted">{s.for}</p>
                      <p className="mt-2 text-sm font-light text-white/40">{s.includes.join(" · ")}</p>
                    </div>
                    <span aria-hidden="true" className="pt-2 text-3xl font-extralight text-white/40 transition-transform group-hover:translate-x-2 group-hover:text-white">→</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MÉTODO: fundo claro + linha do tempo que se desenha ao rolar */}
      <section id="metodo" className="scroll-mt-16 bg-[#eceef3] text-ink">
        <div className="mx-auto max-w-6xl px-5 py-24 md:py-36">
          <p className="label !text-[#4a4f5e]">Método</p>
          <h2 className={`${h2} max-w-3xl`}>Do diagnóstico à <span className="text-[#4b5d85]">otimização.</span></h2>
          <div className="mt-20"><TimelineH steps={steps} light /></div>
        </div>
      </section>

      {/* 4. DIFERENCIAIS: numerais grandes ao fundo, título fixo à esquerda */}
      <section className="border-t border-white/[0.07]">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:py-36 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="label">Por que nós</p>
            <h2 className={h2}>Diferenciais que você pode <span className="hl">verificar.</span></h2>
          </div>
          <ul className="grid gap-12 self-start">
            {why.map(([t, d], i) => (
              <li key={t} className="relative min-h-[9rem] list-none">
                <span aria-hidden="true" className="pointer-events-none absolute -top-8 left-0 select-none font-display text-[9rem] font-extralight leading-none text-white/[0.05] md:text-[12rem]">0{i + 1}</span>
                <Reveal delay={0.05}>
                  <div className="relative pt-10">
                    <h3 className="text-2xl font-light">{t}</h3>
                    <p className="mt-3 max-w-md font-light text-muted">{d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. PORTFÓLIO */}
      {cases.length > 0 && (
        <section className="border-t border-white/[0.07]">
          <div className="mx-auto max-w-5xl px-5 py-24 text-center md:py-36">
            <p className="label">Portfólio</p>
            <h2 className={`${h2} mx-auto max-w-3xl`}>Nosso trabalho <span className="hl">em prática.</span></h2>
            <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {cases.slice(0, 3).map((c, i) => <Reveal key={c.slug} delay={i * 0.08}><CaseCard c={c} /></Reveal>)}
            </div>
            <Link href="/portfolio" className="btn btn-ghost mt-14">Ver todos os projetos →</Link>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 pb-24 text-center md:pb-36">
          <p className="label">Depoimentos</p>
          <h2 className={`${h2} mx-auto max-w-3xl`}>O que dizem os clientes</h2>
          <div className="mt-14 grid gap-8 text-left md:grid-cols-2">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="border-l border-white/25 pl-6">
                <p className="text-xl font-light">{t.text}</p>
                <footer className="mt-3 text-sm text-muted">{t.name}, {t.role}</footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* 6. FAQ: título à esquerda, perguntas à direita */}
      <section className="border-t border-white/[0.07] bg-ink-2/50">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 md:py-36 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="label">Dúvidas</p>
            <h2 className={h2}>Antes de você <span className="hl">perguntar.</span></h2>
          </div>
          <div className="self-start border-b border-white/10">
            {faq.map((f) => (
              <details key={f.q} className="group border-t border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-light [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl font-extralight leading-none text-white/50 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 font-light text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA FINAL: quase tela cheia */}
      <section className="glow relative flex min-h-[85svh] flex-col items-center justify-center border-t border-white/[0.07] px-5 py-28 text-center">
        <p className="label">Próximo passo</p>
        <h2 className="mx-auto mt-8 max-w-5xl text-[clamp(2.8rem,8vw,7rem)] font-extralight leading-[1.03]">
          Vamos descobrir a sua <span className="hl">oportunidade?</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg font-light text-muted">Peça um diagnóstico gratuito e saia com um plano claro, sem compromisso.</p>
        <div className="mt-12"><Cta href="/contato" id="cta_final">Agendar diagnóstico gratuito <span aria-hidden="true">→</span></Cta></div>
      </section>
    </main>
  );
}