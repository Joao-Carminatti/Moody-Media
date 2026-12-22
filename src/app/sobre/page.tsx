import type { Metadata } from "next";
import { site } from "@/config/site";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ClosingCta } from "@/components/ClosingCta";
import { Avatar } from "@/components/Avatar";
import { why } from "@/data/content";
export const metadata: Metadata = { title: "Sobre", description: "Conheça os sócios da agência de marketing digital e como trabalhamos.", alternates: { canonical: "/sobre" } };
export default function Sobre() {
  return (
    <main>
      <PageHeader eyebrow="Sobre" title={`Quem está por trás da ${site.name}`} em="e como trabalhamos." lead={`Agência 100% remota, atendendo empresas de ${site.regions}. Somos uma agência nova e priorizamos método, transparência e atendimento direto.`} />
      <section className="section">
        <div className="container-x">
          <h2 className="h2">Sócios</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {site.partners.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <article className="panel spot h-full p-7 md:p-9">
                  <div className="flex items-center gap-4">
                    <Avatar name={p.name} photo={p.photo} i={i} size="size-16 text-lg" />
                    <div><h3 className="text-xl leading-tight tracking-[-0.025em]">{p.name}</h3><p className="mt-1 text-sm text-muted">{p.role}</p></div>
                  </div>
                  <div className="mt-7 grid gap-4 leading-relaxed text-muted">{p.bio.split("\n\n").map((para) => <p key={para.slice(0, 24)}>{para}</p>)}</div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section border-t border-line bg-white">
        <div className="container-x">
          <h2 className="h2 max-w-3xl">Princípios que <span className="hl">guiam o trabalho.</span></h2>
          <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {why.map(([t, d, tech]) => (
              <div key={t} className="border-t border-line pt-6">
                <h3 className="text-xl tracking-[-0.025em]">{t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d}</p>
                {tech && <p className="mt-2 text-sm leading-relaxed text-muted">{tech}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
      <ClosingCta title="Vamos descobrir a sua" em="oportunidade?" lead="Peça um diagnóstico gratuito e saia com um plano claro, sem compromisso." id="sobre_cta" />
    </main>
  );
}
