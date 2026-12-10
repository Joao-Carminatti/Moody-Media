/* eslint-disable @typescript-eslint/no-explicit-any */
export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as any;
  // Cria o dataLayer se ainda não existir: o GTM lê os eventos acumulados quando carregar.
  (w.dataLayer = w.dataLayer || []).push({ event, ...params });
  w.gtag?.("event", event, params);
  w.fbq?.("trackCustom", event, params);
}

// Clique em qualquer link de WhatsApp: um evento só, para virar conversão no GA4, Google Ads e Meta Ads.
export function trackWhatsapp(cta: string, label?: string) {
  if (typeof window === "undefined") return;
  track("clique_whatsapp", { cta_posicao: cta, cta_label: label, pagina_origem: window.location.pathname });
}
