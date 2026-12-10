import { Icon } from "./Icon";
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="panel divide-y divide-line overflow-hidden">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-5 text-[1.05rem] font-medium transition-colors hover:bg-canvas md:px-7 md:py-6 [&::-webkit-details-marker]:hidden">
            {f.q}
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-white"><Icon name="plus" className="size-4" /></span>
          </summary>
          <p className="max-w-[68ch] px-5 pb-6 leading-relaxed text-muted md:px-7">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
