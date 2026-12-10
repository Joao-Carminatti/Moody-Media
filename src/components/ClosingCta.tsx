import { Cta } from "./Cta";
import { whatsappLinks, ctaLabel } from "@/config/site";
// Chamada final: faixa escura de largura total que se funde ao rodapé (separada por um filete).
export function ClosingCta({ title, em, lead, id, label = ctaLabel, href = whatsappLinks.generic, children }: { title: string; em?: string; lead?: string; id: string; label?: string; href?: string; children?: React.ReactNode }) {
  return (
    <section className="on-dark ink-band relative isolate overflow-hidden border-b border-white/10 px-5 py-24 text-center md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-96 w-[56rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl" />
      <h2 className="mx-auto max-w-4xl text-[clamp(2.4rem,6.5vw,5.25rem)] leading-[0.98] tracking-[-0.045em]">{title}{em && <> <span className="hl">{em}</span></>}</h2>
      {lead && <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/65">{lead}</p>}
      <div className="mt-10"><Cta href={href} id={id} className="!min-h-12 !px-6 !text-base">{label}</Cta></div>
      {children}
    </section>
  );
}
