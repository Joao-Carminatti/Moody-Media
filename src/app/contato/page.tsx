import type { Metadata } from "next";
import { site, hasEmail, whatsappLinks } from "@/config/site";
import { LeadForm } from "@/components/LeadForm";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { PageHeader } from "@/components/PageHeader";
import { Avatar } from "@/components/Avatar";
import { Icon } from "@/components/Icon";
export const metadata: Metadata = { title: "Contato", description: "Solicite um diagnóstico gratuito de marketing digital.", alternates: { canonical: "/contato" } };
export default function Contato() {
  return (
    <main>
      <PageHeader eyebrow="Contato" title="Solicite seu diagnóstico" em="gratuito." lead="Conte um pouco sobre o seu negócio. Respondemos com os próximos passos, sem compromisso." />
      <section className="section !pt-12 md:!pt-16">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-2xl tracking-[-0.03em]">Prefere falar direto?</h2>
              <div className="mt-5 flex items-center gap-3">
                <span className="flex -space-x-2">{site.partners.map((p, i) => <Avatar key={p.name} name={p.name} photo={p.photo} i={i} />)}</span>
                <p className="flex items-center gap-2 text-sm text-muted"><span className="live-dot size-2 rounded-full" aria-hidden="true" />Atendimento direto com os sócios</p>
              </div>
              <ul className="mt-8 grid gap-3">
                <li>
                  <WhatsAppLink href={whatsappLinks.generic} cta="contato" label="Chamar agora" className="panel spot group flex items-center gap-4 p-5 transition-shadow hover:shadow-[var(--shadow-lift)]">
                    <span className="grid size-11 place-items-center rounded-xl bg-ink text-white"><Icon name="chat" className="size-5" /></span>
                    <span className="flex-1"><span className="block text-sm text-muted">WhatsApp</span><span className="font-semibold">Chamar agora</span></span>
                    <Icon name="arrow" className="size-5 text-faint transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                  </WhatsAppLink>
                </li>
                {hasEmail && <li>
                  <a href={`mailto:${site.email}`} className="panel spot group flex items-center gap-4 p-5 transition-shadow hover:shadow-[var(--shadow-lift)]">
                    <span className="grid size-11 place-items-center rounded-xl border border-line bg-canvas"><Icon name="mail" className="size-5" /></span>
                    <span className="min-w-0 flex-1"><span className="block text-sm text-muted">E-mail</span><span className="block truncate font-semibold">{site.email}</span></span>
                    <Icon name="arrow" className="size-5 text-faint transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                  </a>
                </li>}
                {site.social.instagram && <li><a className="link-line font-medium" href={site.social.instagram}>Instagram</a></li>}
                {site.social.linkedin && <li><a className="link-line font-medium" href={site.social.linkedin}>LinkedIn</a></li>}
              </ul>
              <p className="mt-8 flex items-start gap-2 text-sm text-muted"><Icon name="pin" className="mt-0.5 size-4 shrink-0" />Atendimento remoto para {site.regions}.</p>
            </div>
          </aside>
          <div className="lg:col-span-7"><LeadForm /></div>
        </div>
      </section>
    </main>
  );
}
