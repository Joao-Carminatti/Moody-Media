import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
// O "eyebrow" fica como trilha de navegação discreta, não como rótulo acima do título.
// bg: ilustração de fundo opcional (páginas de serviço). No desktop fica à direita, esmaecendo para o texto.
// Com ilustração, título e texto ficam mais estreitos no desktop para não passar por cima dela.
// No celular vira um quadro no alto, à direita, atrás do título, bem clara (quase marca d'água) para o texto seguir legível.
export function PageHeader({ eyebrow, title, em, lead, bg, children }: { eyebrow?: string; title: string; em?: string; lead?: string; bg?: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div aria-hidden="true" className="grid-fade absolute inset-0 -z-10 opacity-60" />
      {bg && (
        <div aria-hidden="true" className="hero-photo absolute right-0 top-0 -z-10 aspect-square w-[92%] lg:bottom-0 lg:aspect-auto lg:w-[52%]">
          <Image src={bg} alt="" fill priority sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover [filter:saturate(0.55)_contrast(1.04)]" />
          <div className="absolute inset-0 bg-canvas/[0.86] lg:bg-canvas/15" />
        </div>
      )}
      <div className="container-x pb-16 pt-12 md:pb-24 md:pt-20">
        {eyebrow && <nav aria-label="Trilha" className="text-sm text-muted"><Link href="/" className="link-line">Início</Link> <span aria-hidden="true" className="px-1.5 text-faint">/</span> <span className="text-ink">{eyebrow}</span></nav>}
        <Reveal delay={0.04}><h1 className={`mt-8 max-w-4xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[1] tracking-[-0.04em] ${bg ? "lg:max-w-[36rem] lg:text-[clamp(3.5rem,5.2vw,4.25rem)]" : ""}`}>{title}{em && <> <span className="hl">{em}</span></>}</h1></Reveal>
        {lead && <Reveal delay={0.1}><p className={`lead mt-7 max-w-2xl ${bg ? "lg:max-w-[32rem]" : ""}`}>{lead}</p></Reveal>}
        {children}
      </div>
    </section>
  );
}
