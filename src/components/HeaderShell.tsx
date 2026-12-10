"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { Cta } from "./Cta";
import { whatsappLinks, ctaLabel } from "@/config/site";

// Cabeçalho que condensa ao rolar: ganha fundo, borda e sombra.
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="sticky top-0 z-40 px-2 pt-3 md:px-[0.75rem]">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-3 py-2 pl-4 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:px-8 ${
          scrolled ? "border-line bg-white/80 shadow-[0_8px_30px_-12px_rgba(12,14,19,0.18)] backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        {children}
      </div>
    </header>
  );
}

export function MobileMenu({ nav }: { nav: [string, string][] }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);
  return (
    <div ref={ref} className="relative lg:hidden">
      <button type="button" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen((o) => !o)} className="grid size-10 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink">
        <span aria-hidden="true" className="relative block h-3 w-4">
          <i className={`absolute inset-x-0 top-0 h-[1.5px] rounded bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
          <i className={`absolute inset-x-0 bottom-0 h-[1.5px] rounded bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
        </span>
      </button>
      {open && (
        <nav id="menu-mobile" aria-label="Menu mobile" className="fadeup panel absolute right-0 top-12 grid w-[min(18rem,calc(100vw-2rem))] gap-0.5 p-2 !shadow-[var(--shadow-lift)]">
          {nav.map(([h, l]) => (
            <Link key={h} href={h} className={`flex items-center justify-between rounded-lg px-3 py-3 text-[0.98rem] hover:bg-canvas ${path === h ? "font-semibold text-ink" : "text-ink/80"}`}>
              {l}<Icon name="arrow" className="size-4 text-faint" />
            </Link>
          ))}
          <Cta href={whatsappLinks.generic} id="menu_mobile" className="mt-2">{ctaLabel}</Cta>
        </nav>
      )}
    </div>
  );
}
