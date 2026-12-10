"use client";
import { useState } from "react";
import { waLink, ctaLabel } from "@/config/site";
import { track, trackWhatsapp } from "@/lib/track";

const fields = [
  ["nome", "Nome"], ["empresa", "Empresa"], ["segmento", "Segmento"],
  ["cidade", "Cidade/Estado"], ["whatsapp", "Seu WhatsApp"],
] as const;
const input = "mt-2 block min-h-12 w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-ink shadow-[0_1px_2px_rgba(12,14,19,0.04)] transition-[border-color,box-shadow] placeholder:text-faint hover:border-ink/40 focus:border-ink focus:shadow-[0_0_0_4px_rgba(12,14,19,0.08)] focus:outline-none aria-[invalid=true]:border-red-600";

export function LeadForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const errs: Record<string, string> = {};
    for (const [k, label] of fields) if (!data[k]?.trim()) errs[k] = `Informe: ${label}.`;
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setMsg(
      `Olá! Quero solicitar um diagnóstico gratuito.\nNome: ${data.nome}\nEmpresa: ${data.empresa}\nSegmento: ${data.segmento}\nCidade/UF: ${data.cidade}\nInteresse: ${data.servico}\nInvestimento mensal: ${data.investimento}\nWhatsApp: ${data.whatsapp}${data.mensagem?.trim() ? `\nSobre o negócio: ${data.mensagem.trim()}` : ""}`,
    );
    setState("sending");
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setState(r.ok ? "ok" : "error");
      if (r.ok) track("lead_submit");
    } catch { setState("error"); }
  }
  return (
    <form onSubmit={onSubmit} noValidate className="panel grid w-full gap-5 p-6 sm:grid-cols-2 md:p-8">
      {fields.map(([k, label]) => (
        <div key={k} className={k === "nome" ? "sm:col-span-2" : ""}>
          <label htmlFor={k} className="block text-sm font-semibold">{label}</label>
          <input id={k} name={k} autoComplete={k === "nome" ? "name" : k === "empresa" ? "organization" : k === "whatsapp" ? "tel" : undefined} inputMode={k === "whatsapp" ? "tel" : undefined} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={input} />
          {errors[k] && <p id={`${k}-err`} role="alert" className="mt-1.5 text-sm text-red-700">{errors[k]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="servico" className="block text-sm font-semibold">Serviço de interesse</label>
        <select id="servico" name="servico" className={input}>
          <option>Social Media</option><option>Tráfego Pago</option><option>Websites</option><option>Mais de um</option>
        </select>
      </div>
      <div>
        <label htmlFor="investimento" className="block text-sm font-semibold">Investimento mensal em marketing</label>
        <select id="investimento" name="investimento" className={input}>
          <option>Ainda não invisto</option><option>Até R$ 1.000</option><option>R$ 1.000 a R$ 5.000</option><option>Acima de R$ 5.000</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="mensagem" className="block text-sm font-semibold">Conte rapidamente sobre seu negócio</label>
        <textarea id="mensagem" name="mensagem" rows={4} maxLength={1000} className={`${input} min-h-32 resize-y`} />
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button className="btn btn-primary !min-h-12 sm:col-span-2" disabled={state === "sending"}>{state === "sending" ? "Enviando…" : ctaLabel}</button>
      <div aria-live="polite" className="sm:col-span-2">
        {state === "ok" && (
          <p className="rounded-xl border border-brand/25 bg-brand-soft p-4 text-sm leading-relaxed">Recebemos seu pedido! Entraremos em contato em breve. Quer agilizar?{" "}
            <a className="font-semibold underline" href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsapp("form_sucesso", "Falar agora pelo WhatsApp")}>Falar agora pelo WhatsApp</a>.</p>
        )}
        {state === "error" && (
          <p className="rounded-xl border border-line-strong bg-canvas p-4 text-sm leading-relaxed">Não conseguimos enviar automaticamente. Seus dados já estão prontos:{" "}
            <a className="font-semibold underline" href={waLink(msg)} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsapp("form_fallback", "enviar pelo WhatsApp")}>enviar pelo WhatsApp</a>.</p>
        )}
      </div>
    </form>
  );
}
