"use client";
import { trackWhatsapp } from "@/lib/track";
export function WhatsAppLink({ href, className, cta = "link", label, children }: { href: string; className?: string; cta?: string; label?: string; children: React.ReactNode }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsapp(cta, label)}>{children}</a>;
}
