export type FeatureGroup = "rapidos" | "social" | "campanhas" | "grupo";
export type FeatureFilterId = "todos" | FeatureGroup;
export type CampaignType = "rifa" | "sorteio";
export type CampaignFilterId = "todos" | CampaignType;
export type CampaignArt = "citrus" | "book" | "plant";
export type CampaignTone = "orange" | "purple" | "green";
export type QuickToolSlug =
  | "nomes"
  | "numeros"
  | "listas-conectadas"
  | "equipes"
  | "roleta"
  | "coin"
  | "cara-ou-coroa"
  | "lista-pre-definida"
  | "facebook"
  | "instagram"
  | "rifas"
  | "loterias"
  | "amigo-secreto"
  | "cartelas-de-bingo"
  | "bingo"


export type QuickTool = {
  slug: QuickToolSlug;
  group: FeatureGroup;
  category: string;
  title: string;
  description: string;
  instructions: string;
};

export type Campaign = {
  id: string;
  type: CampaignType;
  search: string;
  label: string;
  category: string;
  tone: CampaignTone;
  title: string;
  description: string;
  note: string;
  art: CampaignArt;
  details: string;
};

export const quickTools: QuickTool[] = [
  {
    slug: "numeros",
    group: "rapidos",
    category: "SORTEIOS RÁPIDOS",
    title: "Sorteio de números",
    description: "Escolha números para rifas, sorteios e outras combinações.",
    instructions: "Escolha os limites do intervalo e quantos números você quer sortear. O resultado aparece só nesta página."
  },
  {
    slug: "nomes",
    group: "rapidos",
    category: "SORTEIOS RÁPIDOS",
    title: "Nomes e listas",
    description: "Sorteie entre nomes ou opções de uma lista e arquivos de texto.",
    instructions: ""
  },
  {
    slug: "listas-conectadas",
    group: "rapidos",
    category: "SORTEIOS RÁPIDOS",
    title: "Listas conectadas",
    description: "Combine valores de duas listas e embaralhe os pares.",
    instructions: "Digite ou cole um nome por linha. Cada linha vale uma opção; linhas vazias são ignoradas."
  },
  {
    slug: "equipes",
    group: "rapidos",
    category: "SORTEIOS RÁPIDOS",
    title: "Sorteio de equipes",
    description: "Distribua participantes em times de forma fácil e intuitiva.",
    instructions: "Informe os participantes, um por linha, e escolha em quantas equipes dividir o grupo."
  },
  {
    slug: "roleta",
    group: "rapidos",
    category: "SORTEIOS RÁPIDOS",
    title: "Roleta personalizada",
    description: "Sorteie nomes e opções em uma roleta com seu próprio estilo.",
    instructions: "Escreva uma opção por linha. Gire a roleta para escolher uma delas ao acaso."
  },
  {
    slug: "cara-ou-coroa",
    group: "rapidos",
    category: "SORTEIOS RÁPIDOS",
    title: "Cara ou coroa",
    description: "Uma escolha rápida para desempatar ou decidir o próximo passo.",
    instructions: "Pense na sua pergunta, lance a moeda e deixe o acaso decidir entre cara e coroa.",
  },
  {
    slug: "lista-pre-definida",
    group: "rapidos",
    category: "SORTEIOS RÁPIDOS",
    title: "Lista pré-definida",
    description: "Sorteie entre participantes de uma lista salva no painel.",
    instructions: ""
  },
  {
    slug: "facebook",
    group: "social",
    category: "REDES SOCIAIS",
    title: "Sorteio no Facebook",
    description: "Selecione comentários de páginas, grupos e perfis pessoais.",
    instructions: ""
  },
  {
    slug: "instagram",
    group: "social",
    category: "REDES SOCIAIS",
    title: "Sorteio no Instagram",
    description: "Sorteio grátis entre comentários, planejado para funcionar independentemente da quantidade.",
    instructions: ""
  },
  {
    slug: "rifas",
    group: "campanhas",
    category: "RIFAS E LOTERIAS",
    title: "Rifas online",
    description: "Venda, gerenciamento e realização de sorteios de rifas.",
    instructions: ""
  },
  {
    slug: "loterias",
    group: "campanhas",
    category: "RIFAS E LOTERIAS",
    title: "Resultados das loterias",
    description: "Acompanhe os resultados das loterias da Caixa.",
    instructions: ""
  },
  {
    slug: "amigo-secreto",
    group: "grupo",
    category: "GRUPOS E BINGO",
    title: "Amigo Secreto",
    description: "Organize a brincadeira com opções de restrições entre participantes.",
    instructions: ""
  },
  {
    slug: "bingo",
    group: "grupo",
    category: "GRUPOS E BINGO",
    title: "Bingo virtual ao vivo",
    description: "Conduza partidas em tempo real com outras pessoas.",
    instructions: ""
  },
  {
    slug: "cartelas-de-bingo",
    group: "grupo",
    category: "GRUPOS E BINGO",
    title: "Cartelas de bingo",
    description: "Gere cartelas personalizadas: tradicionais com números ou com palavras.",
    instructions: ""
  },
];

export const featureFilters = [
  { id: "todos", label: "Todas" },
  { id: "rapidos", label: "Sorteios rápidos" },
  { id: "social", label: "Redes sociais" },
  { id: "campanhas", label: "Rifas e loterias" },
  { id: "grupo", label: "Grupos e bingo" },
] satisfies {
  id: FeatureFilterId;
  label: string;
}[];

export const campaigns: Campaign[] = [
  {
    id: "dia",
    type: "rifa",
    search: "kit café da manhã rifa cesta gourmet exemplo",
    label: "RIFA · EXEMPLO",
    category: "Rifa demonstrativa",
    tone: "orange",
    title: "Um começo de dia especial",
    description: "Uma ideia de campanha com descrição e detalhes fáceis de encontrar.",
    note: "Regras transparentes",
    art: "citrus",
    details:
      "Exemplo de uma campanha de rifa com uma proposta simples, descrição do prêmio e regras em destaque. Este cartão serve apenas para demonstrar como uma campanha poderia ser apresentada.",
  },
  {
    id: "pausa",
    type: "sorteio",
    search: "sorteio pausa leitura livro cultura exemplo",
    label: "SORTEIO · EXEMPLO",
    category: "Sorteio demonstrativo",
    tone: "purple",
    title: "Uma pausa para você",
    description: "Uma campanha de exemplo, com informações essenciais em destaque.",
    note: "Detalhes visíveis",
    art: "book",
    details:
      "Exemplo de uma campanha de sorteio organizada com informações essenciais em primeiro plano. O conteúdo é ilustrativo e não representa uma oportunidade ativa.",
  },
  {
    id: "verde",
    type: "rifa",
    search: "rifa casa plantas jardim verde exemplo",
    label: "RIFA · EXEMPLO",
    category: "Rifa demonstrativa",
    tone: "green",
    title: "Mais verde por perto",
    description: "Apresente o prêmio, a proposta e os próximos passos sem ruído.",
    note: "Tudo num só lugar",
    art: "plant",
    details:
      "Exemplo de campanha para mostrar como a descrição, a proposta e os próximos passos podem aparecer juntos. Não há participação ou prêmio associado a esta demonstração.",
  },
];

export const campaignFilters: {
  id: CampaignFilterId;
  label: string;
  count?: string;
}[] = [
    { id: "todos", label: "Todas", count: "03" },
    { id: "rifa", label: "Rifas" },
    { id: "sorteio", label: "Sorteios" },
  ];

export function getQuickToolBySlug(slug: string): QuickTool | undefined {
  return quickTools.find((tool) => tool.slug === slug);
}

export const getFilterCount = (filterId: FeatureFilterId) => {
  if (filterId === "todos") {
    return quickTools.length;
  }

  return quickTools.filter(
    (tool) => tool.group === filterId
  ).length;
};