"use client";
import { track, trackWhatsapp } from "@/lib/track";
import { Arrow, Icon } from "./Icon";
type V = "primary" | "dark" | "outline" | "ghost" | "amber" | "ghost-light";
const map: Record<V, string> = { primary: "primary", amber: "primary", dark: "dark", outline: "outline", ghost: "ghost", "ghost-light": "ghost" };
// Remove setas digitadas no texto: a seta é desenhada (Icon).
const clean = (c: React.ReactNode) => (typeof c === "string" ? c.replace(/\s*→\s*$/, "") : c);
// Links de WhatsApp abrem em nova aba, levam o ícone de conversa e disparam clique_whatsapp.
export function Cta({ href, id, variant = "primary", arrow = true, className = "", children }: { href: string; id: string; variant?: V; arrow?: boolean; className?: string; children: React.ReactNode }) {
  const kids = Array.isArray(children) ? children.map(clean) : clean(children);
  const wa = href.startsWith("https://wa.me/");
  return (
    <a
      href={href}
      className={`btn btn-${map[variant]} ${className}`}
      {...(wa && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={() => (wa ? trackWhatsapp(id, typeof children === "string" ? children : undefined) : track("cta_click", { id }))}
    >
      {wa && <Icon name="chat" className="size-[1.1em]" />}
      {kids}
      {arrow && !wa && <Arrow />}
    </a>
  );
}
