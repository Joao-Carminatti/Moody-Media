import Link from "next/link";
import { site, hasEmail, whatsappLinks, ctaLabel } from "@/config/site";
import { services } from "@/data/services";
import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";
import { HeaderShell, MobileMenu } from "./HeaderShell";
import { Cta } from "./Cta";
const nav: [string, string][] = [...services.map((s): [string, string] => [`/servicos/${s.slug}`, s.title]), ["/#depoimentos", "Depoimentos"], ["/sobre", "Sobre"]];

export function Header() {
  return (
    <HeaderShell>
      <Link href="/" aria-label="Início" className="text-ink"><Logo /></Link>
      <nav aria-label="Principal" className="hidden items-center gap-1 text-[0.92rem] text-muted lg:flex">
        {nav.map(([h, l]) => <Link key={h} href={h} className="rounded-full px-3.5 py-2 transition-colors hover:bg-ink/[0.05] hover:text-ink">{l}</Link>)}
      </nav>
      <div className="flex items-center gap-2">
        <Cta href={whatsappLinks.generic} id="header" className="hidden !min-h-10 !px-4 !text-sm sm:inline-flex">{ctaLabel}</Cta>
        <MobileMenu nav={nav} />
      </div>
    </HeaderShell>
  );
}

export function Footer() {
  return (
    <footer className="on-dark ink-band">
      <div className="container-x pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <span className="text-white [--logo-fg:#0c0e13]"><Logo /></span>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{site.tagline}</p>
          </div>
          <FooterCol title="Serviços">{services.map((s) => <li key={s.slug}><Link href={`/servicos/${s.slug}`} className="link-line">{s.title}</Link></li>)}</FooterCol>
          <FooterCol title="Agência">
            <li><Link href="/#depoimentos" className="link-line">Depoimentos</Link></li>
            <li><Link href="/sobre" className="link-line">Sobre</Link></li>
            <li><Link href="/contato" className="link-line">Contato</Link></li>
            <li><Link href="/politica-de-privacidade" className="link-line">Privacidade</Link></li>
            <li><Link href="/termos" className="link-line">Termos</Link></li>
          </FooterCol>
          <FooterCol title="Contato">
            <li><WhatsAppLink href={whatsappLinks.generic} cta="rodape" label="WhatsApp" className="link-line">WhatsApp</WhatsAppLink></li>
            {hasEmail && <li><a className="link-line break-all" href={`mailto:${site.email}`}>{site.email}</a></li>}
            {site.social.instagram && <li><a className="link-line" href={site.social.instagram}>Instagram</a></li>}
            {site.social.linkedin && <li><a className="link-line" href={site.social.linkedin}>LinkedIn</a></li>}
          </FooterCol>
        </div>
        <p aria-hidden="true" className="mt-20 select-none text-[clamp(3.5rem,13vw,10.5rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-white/[0.07]">{site.name}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {site.name}{site.cnpj && ` · CNPJ ${site.cnpj}`}</p>
          <p>Atendimento remoto · {site.regions}</p>
        </div>
      </div>
    </footer>
  );
}
function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-5 grid gap-3 text-sm text-white/65">{children}</ul>
    </div>
  );
}
