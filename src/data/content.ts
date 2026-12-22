// Dados reais entram aqui. Listas vazias => seções ocultas (nada de números ou depoimentos inventados).
export const stats: { value: number; label: string; suffix?: string }[] = [];
// DEPOIMENTOS. Só depoimentos reais, enviados pelos clientes. Lista vazia => seção mostra o espaço reservado.
// Parágrafos separados por linha em branco (\n\n).
export const testimonials: { name: string; role: string; text: string }[] = [
  {
    name: "João Bellinghausen",
    role: "Patex Imports",
    // Versão resumida do depoimento original (mesmo sentido e números).
    text: "A gente vende no Mercado Livre, na Amazon, na Shopee e no TikTok, e sempre quis trazer essas vendas para os clientes comprarem direto com a gente, sem ficar tão refém das plataformas. Com 90 dias de trabalho, tivemos um aumento de mais de 50% na receita das vendas diretas da nossa distribuidora.\n\nO João é super atencioso, explica tudo que a gente questiona e está sempre de prontidão. Recomendo bastante para quem enfrenta esse mesmo desafio de se desvincular dos marketplaces.",
  },
  {
    name: "Edna",
    role: "Unique Decor",
    text: "Antes, investíamos em anúncios, mas não conseguíamos alcançar os resultados que esperávamos. Desde que o João assumiu a gestão do nosso tráfego pago, tivemos um aumento de 40% nos pedidos pelo WhatsApp em apenas três meses!\n\nAlém dos resultados alcançados, destacamos sua atenção, dedicação e disponibilidade para esclarecer nossas dúvidas. O João mantém uma comunicação clara e apresenta relatórios detalhados, permitindo acompanhar de perto o desempenho das campanhas.\n\nEstamos muito satisfeitos com o trabalho e com os resultados dessa parceria. Recomendamos o João para empresas que desejam fortalecer sua presença digital e ampliar suas vendas pela internet.",
  },
  {
    name: "Leonardo",
    role: "Embalatuba",
    text: "Aqui na Embalatuba, tivemos uma experiência muito positiva com o trabalho de tráfego pago. Recebemos vários contatos de potenciais clientes através dos anúncios, e alguns desses contatos já se converteram em vendas. Além disso, conseguimos apresentar nossa empresa e nossos produtos para novos clientes, o que é muito importante para o crescimento do nosso negócio.\n\nEstamos satisfeitos com o trabalho e acreditamos que temos potencial para alcançar resultados ainda melhores. Recomendamos!",
  },
];
// DIFERENCIAIS (home e Sobre): [benefício, explicação, termo técnico opcional, exibido menor no final].
export const why: [string, string, string?][] = [
  ["Uma única estratégia, foco em vendas", "Social, tráfego e site com uma meta e um plano só — não três serviços soltos puxando pra lados diferentes. Tudo trabalhando pra te trazer cliente."],
  ["Você sabe de onde vem cada cliente", "A gente mede tudo na sua conta pra mostrar, de verdade, qual anúncio e qual canal trouxe cada contato e cada venda. Você enxerga pra onde vai cada real — sem achismo.", "(Medição, eventos e conversões montados do zero com GTM.)"],
  ["Um site feito pra vender, não só pra ser bonito", "Rápido, claro e pensado pra transformar visita em cliente. Site bonito que não traz contato não serve — o seu é feito pra converter."],
  ["A gente ajusta pelo que dá resultado — e te mostra tudo", "Mês a mês, melhoramos o que funciona e cortamos o que não traz retorno. Decisão por número real, não por “feeling” — e você recebe um relatório claro.", "(Acompanhamos CPA, ROAS e CTR.)"],
];
export const serviceFaq: Record<string, { q: string; a: string }[]> = {
  "social-media": [
    { q: "Quantas postagens por mês?", a: "Varia conforme o plano. Montamos a quantidade ideal no diagnóstico, de acordo com seu objetivo e capacidade de produção." },
    { q: "Vocês produzem as imagens?", a: "Sim, conforme o plano contratado." },
    { q: "Quais redes vocês cuidam?", a: "Instagram, Facebook e LinkedIn, conforme onde seu público está. Definimos as prioridades no diagnóstico." },
    { q: "Eu preciso aparecer em vídeo?", a: "Não necessariamente. A gente trabalha com formatos que funcionam pro seu negócio — e se vídeo com você na frente fizer sentido, a gente te orienta em roteiro e gravação." },
    { q: "Vocês respondem comentários e mensagens?", a: "Depende do plano — tem pacote que inclui gestão de comunidade (responder comentários e direct). A gente alinha isso no escopo." },
  ],
  "trafego-pago": [
    { q: "Qual o investimento mínimo em anúncios?", a: "Não existe número mágico — depende do seu objetivo, do mercado e da concorrência. Na prática, a gente define junto com você um valor que seja suficiente pra campanha sair da fase de aprendizado e gerar dado confiável, sem desperdiçar verba. Isso faz parte do diagnóstico." },
    { q: "Há garantia de resultado?", a: "Não. Nenhuma agência séria promete isso; trabalhamos com metas e otimização contínua." },
    { q: "A verba dos anúncios está inclusa no valor?", a: "Não. A verba vai direto pras plataformas (Meta, Google) e é sempre sua. O que você paga pra Moody é a gestão das campanhas. Assim você tem controle e transparência total do que é investido em mídia." },
    { q: "Vocês criam os anúncios (imagens e textos)?", a: "Sim. Criativos e copies dos anúncios estão incluídos conforme o plano contratado. Você aprova antes de ir ao ar." },
    { q: "Preciso ter um site ou landing page pronto?", a: "Ajuda, mas não é obrigatório. Se a sua página de destino estiver fraca, a gente aponta no diagnóstico — e, se fizer sentido, criamos uma landing page focada em conversão." },
  ],
  websites: [
    { q: "Qual o prazo de entrega?", a: "2 a 4 semanas, conforme o escopo." },
    { q: "O site fica meu?", a: "Sim. Combinamos domínio e hospedagem em contrato." },
    { q: "Tem manutenção depois que o site vai no ar?", a: "Sim, oferecemos suporte e manutenção conforme o combinado em contrato — pra manter o site rápido, seguro e atualizado." },
    { q: "Consigo editar o site sozinho depois?", a: "Depende do projeto — dá pra entregar com uma área editável pros conteúdos que você mais atualiza. A gente alinha isso no briefing." },
    { q: "Vocês escrevem os textos do site?", a: "Sim, a criação de conteúdo das páginas está inclusa — textos pensados pra converter, não só pra preencher espaço." },
  ],
};
// Textos de "Prazo e investimento" de cada serviço. Fora do site no teste atual (branch teste-secoes).
export const serviceTerms: Record<string, string> = {
  "trafego-pago": "Plano mínimo de 3 meses — é o tempo real pra montar a medição, testar hipóteses e a otimização começar a compor resultado. O investimento em gestão varia conforme os objetivos e o escopo de cada cliente e é apresentado na proposta. A verba de anúncios é separada e paga direto às plataformas.",
  "social-media": "Plano mínimo de 3 meses — tempo necessário pra estruturar a linha editorial, produzir com consistência e a presença começar a gerar resultado. O investimento varia conforme a quantidade de conteúdo e o escopo de cada plano, apresentado na proposta.",
  websites: "O investimento varia conforme o escopo do projeto (número de páginas, funcionalidades e integrações) e é apresentado na proposta. O prazo médio de entrega é de 2 a 4 semanas, definido no briefing.",
};
export const legal = {
  "politica-de-privacidade": { title: "Política de Privacidade", sections: [
    ["Dados coletados", "Coletamos os dados enviados no formulário (nome, empresa, segmento, cidade, serviço, investimento e WhatsApp) e, com seu consentimento, dados de navegação via analytics."],
    ["Finalidade", "Responder ao seu pedido de diagnóstico e melhorar o site."],
    ["Seus direitos (LGPD)", "Você pode solicitar acesso, correção ou exclusão dos dados pelo e-mail de contato."],
    ["Cookies", "Scripts de análise só carregam após o seu aceite no banner."]] },
  termos: { title: "Termos de Uso", sections: [
    ["Uso do site", "O conteúdo é informativo e não constitui promessa de resultados."],
    ["Propriedade intelectual", "Textos, marca e design pertencem à agência."],
    ["Alterações", "Estes termos podem ser atualizados a qualquer momento."]] },
} as const;
