// FONTE ÚNICA DE VERDADE DA MARCA. Troque os [PLACEHOLDERS] quando definir.
export const site = {
  name: "Moody Media",
  tagline: "Marketing digital com método, transparência e performance",
  description:
    "Agência de marketing digital remota: social media, gestão de tráfego pago e criação de sites para empresas do Sul e Sudeste do Brasil.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  whatsapp: "5548988027036", // DDI+DDD+número, só dígitos
  email: "contato@example.com",
  cnpj: "", // preencher quando houver
  social: { instagram: "", linkedin: "" },
  partners: [
  { name: "João Gabriel Braz Carminatti",
    role: "Sócio",
    bio: "Sou desenvolvedor e cuido da parte técnica da Moody: sites, integrações e automações. Comecei como desenvolvedor de integração, conectando sistemas por APIs e automatizando processos com Make e n8n.\n\nDesenvolvo os sites em Next.js, React e TypeScript, com foco em velocidade, acessibilidade e conversão. Um anúncio só rende quando a página que recebe o clique carrega rápido e leva o visitante a uma ação. Também conecto o site às ferramentas do dia a dia do cliente, para que cada contato chegue ao lugar certo, sem trabalho manual.\n\nSou formado em Análise e Desenvolvimento de Sistemas e trabalho com Python, SQL e Git. Em cada projeto, trago código limpo, atenção ao detalhe e comunicação clara.",
  },
  {
    name: "João Filipe de Lima Matos",
    role: "Sócio",
    bio: "Trabalho com tráfego pago há 6 anos. Passei por agências e gerenciei contas B2B e B2C, com grandes orçamentos, do e-commerce que precisa vender todo dia à empresa de tecnologia com ciclo de venda longo.\n\nNesse tempo aprendi que o que separa a campanha que performa da que só gasta não é sorte nem “criativo viral”: é método e medição. Por isso não trabalho só subindo anúncio. Monto o rastreamento de ponta a ponta (GTM, GA4, conversões) para cada real investido ter dado por trás, e cada decisão nascer de número real, não de achismo.\n\nJá rodei campanhas em Meta, Google e LinkedIn, em segmentos bem diferentes. É essa bagagem que eu trago para cada cliente da Moody: estratégia clara, execução técnica e transparência total.",
  },
],
  regions: "Sul (PR, SC, RS) e Sudeste (SP, RJ, MG, ES)",
};
export const waLink = (msg: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
