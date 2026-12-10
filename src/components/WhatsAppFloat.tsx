"use client";
import { whatsappLinks } from "@/config/site";
import { trackWhatsapp } from "@/lib/track";
// Botão flutuante de WhatsApp, presente em todas as páginas.
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLinks.generic}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      onClick={() => trackWhatsapp("botao_flutuante", "WhatsApp flutuante")}
      className="fadeup fixed bottom-4 right-4 z-40 grid size-14 place-items-center rounded-full bg-brand text-white shadow-[0_12px_30px_-8px_rgba(21,128,61,0.55)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-offset-4 md:bottom-6 md:right-6"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7" fill="currentColor">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.08.9.9-3-.2-.31a8.2 8.2 0 1 1 6.88 3.74zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.2 3.7.58.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.17-.47-.29z" />
      </svg>
    </a>
  );
}
