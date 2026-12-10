import { site } from "@/config/site";
// Provisório: marca em texto + símbolo simples. Troque por <svg> do logo quando existir.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6"><rect width="24" height="24" rx="7" fill="currentColor" /><path d="M6.5 16.5v-9l5.5 6 5.5-6v9" fill="none" stroke="var(--logo-fg, #fff)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <span className="text-[1.02rem] font-semibold tracking-[-0.02em]">{site.name}</span>
    </span>
  );
}
