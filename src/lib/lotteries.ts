export type LotteryFormat =
  | "numbers"
  | "double-draw"
  | "federal"
  | "super-sete"
  | "mais-milionaria"
  | "loteca";

export type LotteryDefinition = {
  slug: string;
  name: string;
  format: LotteryFormat;
  apiSlug?: string;
  officialUrl: string;
  drawTimes: Partial<Record<number, string>>;
};

export const CAIXA_SCHEDULE_URL = "https://loterias.caixa.gov.br/Paginas/regras-sorteios.aspx";

export const LOTTERIES: LotteryDefinition[] = [
  {
    slug: "megasena",
    name: "Mega-Sena",
    format: "numbers",
    apiSlug: "megasena",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Mega-Sena.aspx",
    drawTimes: { 0: "11h", 2: "21h", 4: "21h" },
  },
  {
    slug: "quina",
    name: "Quina",
    format: "numbers",
    apiSlug: "quina",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Quina.aspx",
    drawTimes: { 0: "11h", 1: "21h", 2: "21h", 3: "21h", 4: "21h", 5: "21h" },
  },
  {
    slug: "duplasena",
    name: "Dupla Sena",
    format: "double-draw",
    apiSlug: "duplasena",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Dupla-Sena.aspx",
    drawTimes: { 1: "21h", 3: "21h", 5: "21h" },
  },
  {
    slug: "lotofacil",
    name: "Lotofácil",
    format: "numbers",
    apiSlug: "lotofacil",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Lotofacil.aspx",
    drawTimes: { 0: "11h", 1: "21h", 2: "21h", 3: "21h", 4: "21h", 5: "21h" },
  },
  {
    slug: "lotomania",
    name: "Lotomania",
    format: "numbers",
    apiSlug: "lotomania",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Lotomania.aspx",
    drawTimes: { 1: "21h", 3: "21h", 5: "21h" },
  },
  {
    slug: "diadesorte",
    name: "Dia de Sorte",
    format: "numbers",
    apiSlug: "diadesorte",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Dia-de-Sorte.aspx",
    drawTimes: { 0: "11h", 1: "21h", 2: "21h", 3: "21h", 4: "21h", 5: "21h" },
  },
  {
    slug: "timemania",
    name: "Timemania",
    format: "numbers",
    apiSlug: "timemania",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Timemania.aspx",
    drawTimes: { 0: "11h", 2: "21h", 4: "21h" },
  },
  {
    slug: "federal",
    name: "Loteria Federal",
    format: "federal",
    apiSlug: "federal",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Federal.aspx",
    drawTimes: { 0: "11h", 3: "20h" },
  },
  {
    slug: "loteca",
    name: "Loteca",
    format: "loteca",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Loteca.aspx",
    drawTimes: {},
  },
  {
    slug: "supersete",
    name: "Super Sete",
    format: "super-sete",
    apiSlug: "supersete",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Super-Sete.aspx",
    drawTimes: { 1: "21h", 3: "21h", 5: "21h" },
  },
  {
    slug: "maismilionaria",
    name: "+Milionária",
    format: "mais-milionaria",
    apiSlug: "maismilionaria",
    officialUrl: "https://loterias.caixa.gov.br/Paginas/Mais-Milionaria.aspx",
    drawTimes: { 3: "21h", 5: "21h" },
  },
];

export type LotterySlug = (typeof LOTTERIES)[number]["slug"];
export type LotteryDefinitionForSlug = LotteryDefinition & { slug: LotterySlug };

export type PrizeTier = {
  description: string;
  winners: number;
  prize: number;
};

export type LotteryResult = {
  lottery: string;
  contest: number;
  date: string;
  numbers: string[];
  trevos: string[];
  heartTeam: string | null;
  monthOfLuck: string | null;
  prizes: PrizeTier[];
  local: string | null;
  accumulated: boolean | null;
};

export type LotteryFetchState =
  | { status: "loading" }
  | { status: "loaded"; result: LotteryResult }
  | { status: "error"; message: string }
  | { status: "unavailable"; message: string };

export function getLottery(slug: string): LotteryDefinition | undefined {
  return LOTTERIES.find((lottery) => lottery.slug === slug);
}

export function getLotteryArticle(lottery: LotteryDefinition): "da" | "do" {
  return lottery.slug === "diadesorte" || lottery.slug === "supersete" ? "do" : "da";
}

function toStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string | number => typeof item === "string" || typeof item === "number").map(String)
    : [];
}

function toFiniteNumber(value: unknown): number {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : 0;
}

function parseResult(raw: unknown, lottery: LotteryDefinition): LotteryResult {
  if (!raw || typeof raw !== "object") {
    throw new Error("A fonte retornou uma resposta em formato inesperado.");
  }

  const data = raw as Record<string, unknown>;
  const contest = toFiniteNumber(data.concurso);
  const date = typeof data.data === "string" ? data.data : "";
  const numbers = toStringArray(data.dezenas);

  if (!contest || !date || (lottery.format !== "loteca" && numbers.length === 0)) {
    throw new Error("A fonte não retornou um concurso com resultado completo.");
  }

  const prizes = Array.isArray(data.premiacoes)
    ? data.premiacoes.flatMap((item): PrizeTier[] => {
      if (!item || typeof item !== "object") return [];
      const prize = item as Record<string, unknown>;
      return [{
        description: typeof prize.descricao === "string" ? prize.descricao : `Faixa ${toFiniteNumber(prize.faixa)}`,
        winners: toFiniteNumber(prize.ganhadores),
        prize: toFiniteNumber(prize.valorPremio),
      }];
    })
    : [];

  return {
    lottery: typeof data.loteria === "string" ? data.loteria : lottery.apiSlug ?? lottery.slug,
    contest,
    date,
    numbers,
    trevos: toStringArray(data.trevos),
    heartTeam: typeof data.timeCoracao === "string" ? data.timeCoracao : null,
    monthOfLuck: typeof data.mesSorte === "string" ? data.mesSorte : null,
    prizes,
    local: typeof data.local === "string" ? data.local : null,
    accumulated: typeof data.acumulou === "boolean" ? data.acumulou : null,
  };
}

export async function fetchLatestLottery(
  lottery: LotteryDefinition,
  signal?: AbortSignal,
): Promise<LotteryResult> {
  if (!lottery.apiSlug) {
    throw new Error("A consulta automática da Loteca não está disponível nesta versão.");
  }

  const response = await fetch(
    `https://loteriascaixa-api.herokuapp.com/api/${lottery.apiSlug}/latest`,
    { headers: { Accept: "application/json" }, cache: "no-store", signal },
  );

  if (!response.ok) {
    throw new Error(`A fonte respondeu com erro HTTP ${response.status}.`);
  }

  return parseResult(await response.json(), lottery);
}

export function formatDate(date: string): string {
  const match = date.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return date || "data não informada";
  const [, day, month, year] = match;
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" })
    .format(new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))));
}

export function getDrawTime(lottery: LotteryDefinition, date: string): string | null {
  const match = date.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const [, day, month, year] = match;
  const weekday = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day))).getUTCDay();
  return lottery.drawTimes[weekday] ?? null;
}

export function getContestDescription(lottery: LotteryDefinition, result: LotteryResult): string {
  const date = formatDate(result.date);
  const match = result.date.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  const weekday = match
    ? new Intl.DateTimeFormat("pt-BR", { weekday: "long", timeZone: "UTC" })
      .format(new Date(Date.UTC(Number(match[3]), Number(match[2]) - 1, Number(match[1]))))
    : "dia não confirmado";

  if (lottery.format === "loteca") {
    return `Concurso ${lottery.name} ${result.contest} realizado em ${weekday}, ${date}; a apuração depende das partidas e não tem horário fixo.`;
  }

  const time = getDrawTime(lottery, result.date);
  return time
    ? `Concurso ${lottery.name} ${result.contest} realizado em ${weekday}, ${date}, às ${time} (horário regular da CAIXA).`
    : `Concurso ${lottery.name} ${result.contest} realizado em ${weekday}, ${date}; confira o horário no cronograma mensal da CAIXA.`;
}

export function formatPrize(value: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}
