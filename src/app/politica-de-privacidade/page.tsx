import type { Metadata } from "next";
import { legal } from "@/data/content";
import { PageHeader } from "@/components/PageHeader";
const d = legal["politica-de-privacidade"];
export const metadata: Metadata = { title: d.title, alternates: { canonical: "/politica-de-privacidade" } };
export default function Page() {
  return (
    <main>
      <PageHeader eyebrow="Legal" title={d.title} lead="Texto-base: revisar com assessoria jurídica antes de publicar." />
      <div className="container-x max-w-3xl py-16">
        {d.sections.map(([t, x]) => <section key={t} className="border-t border-line py-8"><h2 className="text-xl tracking-[-0.025em]">{t}</h2><p className="mt-2 max-w-[68ch] leading-relaxed text-muted">{x}</p></section>)}
      </div>
    </main>
  );
}
