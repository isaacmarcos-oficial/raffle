"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { CAIXA_SCHEDULE_URL, fetchLatestLottery, getContestDescription, LOTTERIES, type LotteryFetchState } from "@/lib/lotteries";
import { PrizeTable, ResultSummary } from "./lottery-display";
import { DashboardShell } from "../../../dashboard/_components/dashboard-shell";
import { DrawToolLayout } from "@/components/tools/draw-tool-layout";
import { getQuickToolBySlug } from "@/lib/quick-tools";
import { useDrawAnimation } from "@/components/tools/use-draw-animation";

function LoadingCard() {
  return (
    <div aria-label="Carregando resultado" className="grid min-h-52 animate-pulse content-start gap-4" role="status">
      <span className="h-4 w-32 rounded bg-forest/10" />
      <span className="h-8 w-48 rounded bg-forest/10" />
      <div className="flex gap-2">{Array.from({ length: 6 }).map((_, index) => <span className="size-10 rounded-full bg-forest/10" key={index} />)}</div>
      <span className="h-9 w-full rounded-xl bg-forest/10" />
    </div>
  );
}

function LotteryCard({ lottery, state }: { lottery: (typeof LOTTERIES)[number]; state: LotteryFetchState }) {
  const [showPrizes, setShowPrizes] = useState(false);
  const result = state.status === "loaded" ? state.result : null;

  return (
    <article className="flex h-full flex-col rounded-3xl border border-forest/10 bg-white p-5 shadow-sm shadow-forest/5 sm:p-6">
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-forest/45">Loterias CAIXA</p>
          <h2 className="mt-1 font-heading text-xl font-extrabold tracking-tight text-forest">{lottery.name}</h2>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide ${state.status === "loaded" ? "bg-green-soft text-forest" : state.status === "unavailable" ? "bg-orange/15 text-forest" : "bg-paper text-forest/50"}`}>
          {state.status === "loaded" ? "Atualizado" : state.status === "unavailable" ? "Consulta manual" : state.status === "error" ? "Indisponível" : "Buscando"}
        </span>
      </header>

      <div className="mt-5 flex-1">
        {state.status === "loading" ? <LoadingCard /> : null}
        {state.status === "loaded" && result ? (
          <>
            <p className="mb-4 rounded-xl bg-paper px-3 py-2 text-[11px] font-semibold leading-5 text-forest/70">{getContestDescription(lottery, result)}</p>
            <ResultSummary lottery={lottery} result={result} />
          </>
        ) : null}
        {state.status === "error" ? (
          <div className="rounded-2xl border border-orange/25 bg-orange/10 p-4">
            <p className="text-sm font-bold text-forest">Não foi possível carregar este resultado.</p>
            <p className="mt-1 text-xs leading-5 text-forest/70">{state.message}</p>
          </div>
        ) : null}
        {state.status === "unavailable" ? (
          <div className="rounded-2xl border border-orange/25 bg-orange/10 p-4">
            <p className="text-sm font-bold text-forest">Resultado automático não disponível.</p>
            <p className="mt-1 text-xs leading-5 text-forest/70">{state.message}</p>
          </div>
        ) : null}
      </div>

      <div className="mt-5 grid gap-2 border-t border-forest/8 pt-4">
        <Button
          className="w-full justify-center rounded-xl"
          disabled={!result}
          onClick={() => setShowPrizes((visible) => !visible)}
          type="button"
          variant="outline"
        >
          {showPrizes ? "Ocultar ganhadores e prêmios" : "Ver ganhadores e prêmios"}
        </Button>
        {showPrizes && result ? <PrizeTable prizes={result.prizes} /> : null}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-bold">
          <a className="text-forest underline decoration-forest/20 underline-offset-4 hover:decoration-forest" href={`/ferramentas/loterias/${lottery.slug}`}>Detalhe do concurso <span aria-hidden="true">↗</span></a>
          <a className="text-forest/55 hover:text-forest" href={lottery.officialUrl} rel="noreferrer" target="_blank">Fonte CAIXA <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  );
}

export function LotteryResults() {
  const tool = getQuickToolBySlug("loterias");
  if (!tool) { return <div>Ferramenta não encontrada.</div> }

  const [states, setStates] = useState<Record<string, LotteryFetchState>>(() =>
    Object.fromEntries(LOTTERIES.map((lottery) => [
      lottery.slug,
      lottery.apiSlug
        ? { status: "loading" }
        : { status: "unavailable", message: "A integração estática disponível não oferece uma fonte automática de placares da Loteca. Consulte os resultados no portal oficial da CAIXA." },
    ])),
  );
  const [refreshing, setRefreshing] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const loadResults = useCallback(async () => {
    setRefreshing(true);
    setStates((current) => Object.fromEntries(LOTTERIES.map((lottery) => [
      lottery.slug,
      lottery.apiSlug
        ? { status: "loading" }
        : { status: "unavailable", message: "A integração estática disponível não oferece uma fonte automática de placares da Loteca. Consulte os resultados no portal oficial da CAIXA." },
    ])));

    await Promise.all(LOTTERIES.filter((lottery) => lottery.apiSlug).map(async (lottery) => {
      try {
        const result = await fetchLatestLottery(lottery);
        setStates((current) => ({ ...current, [lottery.slug]: { status: "loaded", result } }));
      } catch (error) {
        setStates((current) => ({
          ...current,
          [lottery.slug]: {
            status: "error",
            message: error instanceof Error ? error.message : "Falha de rede ao consultar a fonte.",
          },
        }));
      }
    }));

    setLastChecked(new Date());
    setRefreshing(false);
  }, []);

  useEffect(() => {
    void loadResults();
  }, [loadResults]);

  return (
    <DrawToolLayout
      tool={tool}
      result={null}
    >
      <div className="grid gap-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-green-soft px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-forest"><span aria-hidden="true" className="size-1.5 rounded-full bg-forest" />Resultados recentes</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">Acompanhe os concursos mais recentes e consulte as faixas de premiação.</p>
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <Button className="rounded-full" disabled={refreshing} onClick={() => void loadResults()} type="button">
              <svg aria-hidden="true" className={`mr-2 size-4 ${refreshing ? "animate-spin" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M20 7v5h-5M4 17v-5h5m-4.2-3A7.5 7.5 0 0 1 18.1 6L20 8M4 16l1.9 2A7.5 7.5 0 0 0 19.2 15" /></svg>
              {refreshing ? "Atualizando…" : "Atualizar resultados"}
            </Button>
            {lastChecked ? <span className="text-[10px] text-muted-foreground">Consulta feita às {new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(lastChecked)}</span> : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {LOTTERIES.map((lottery) => (
            <LotteryCard key={lottery.slug} lottery={lottery} state={states[lottery.slug] ?? { status: "loading" }} />
          ))}
        </div>

        <aside className="rounded-3xl bg-forest p-5 text-white sm:p-7">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-green">Sobre os dados</p>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-white/80">Os dez resultados carregados automaticamente vêm de uma API comunitária, sem vínculo oficial ou SLA da CAIXA. Os horários indicados seguem a grade regular publicada pela CAIXA e podem mudar em datas especiais. A Loteca não tem horário fixo por depender dos jogos e ainda não dispõe de uma fonte automática confiável nesta versão estática.</p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold text-green">
            <a className="underline decoration-white/30 underline-offset-4 hover:text-white" href={CAIXA_SCHEDULE_URL} rel="noreferrer" target="_blank">Ver cronograma CAIXA ↗</a>
            <a className="underline decoration-white/30 underline-offset-4 hover:text-white" href="https://github.com/guto-alves/loterias-api" rel="noreferrer" target="_blank">Sobre a fonte dos resultados ↗</a>
          </div>
        </aside>
      </div>
    </DrawToolLayout>
  );
}
