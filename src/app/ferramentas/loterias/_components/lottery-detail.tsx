"use client";

import { useEffect, useState } from "react";
import { CAIXA_SCHEDULE_URL, fetchLatestLottery, getContestDescription, getLotteryArticle, LOTTERIES, LotteryFetchState } from "@/lib/lotteries";
import { PrizeTable, ResultSummary } from "./lottery-display";
import { DrawToolLayout } from "@/components/tools/draw-tool-layout";
import { getQuickToolBySlug } from "@/lib/quick-tools";

export function LotteryDetail({ slug }: { slug: string }) {
  const tool = getQuickToolBySlug("loterias");
  if (!tool) { return <div>Ferramenta não encontrada.</div> }

  const lottery = LOTTERIES.find((item) => item.slug === slug);
  const [state, setState] = useState<LotteryFetchState>(() => lottery?.apiSlug
    ? { status: "loading" }
    : { status: "unavailable", message: "A integração estática disponível não oferece uma fonte automática de placares da Loteca. Consulte os resultados no portal oficial da CAIXA." },
  );

  useEffect(() => {
    if (!lottery?.apiSlug) return;
    const controller = new AbortController();
    void fetchLatestLottery(lottery, controller.signal)
      .then((result) => setState({ status: "loaded", result }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: "error", message: error instanceof Error ? error.message : "Falha de rede ao consultar a fonte." });
      });
    return () => controller.abort();
  }, [lottery]);

  if (!lottery) return null;
  const result = state.status === "loaded" ? state.result : null;

  return (
    <DrawToolLayout
      tool={tool}
      result={null}
    >
      <div className="mx-auto grid max-w-4xl gap-7">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-green-soft px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-forest"><span aria-hidden="true" className="size-1.5 rounded-full bg-forest" />Detalhe do concurso</p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">{lottery.name}</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Resultado mais recente, data de apuração e faixas de premiação disponíveis.</p>
        </div>

        <section aria-label={`Detalhe do resultado da ${lottery.name}`} className="rounded-3xl border border-forest/10 bg-white p-5 shadow-sm shadow-forest/5 sm:p-8">
          {state.status === "loading" ? <p className="animate-pulse rounded-xl bg-paper p-6 text-sm text-muted-foreground" role="status">Carregando o resultado mais recente…</p> : null}
          {state.status === "error" ? (
            <div className="rounded-2xl border border-orange/25 bg-orange/10 p-5" role="alert">
              <h2 className="font-heading text-lg font-extrabold text-forest">Não foi possível carregar este resultado.</h2>
              <p className="mt-2 text-sm leading-6 text-forest/70">{state.message}</p>
            </div>
          ) : null}
          {state.status === "unavailable" ? (
            <div className="rounded-2xl border border-orange/25 bg-orange/10 p-5" role="status">
              <h2 className="font-heading text-lg font-extrabold text-forest">Consulta automática indisponível</h2>
              <p className="mt-2 text-sm leading-6 text-forest/70">{state.message}</p>
              <p className="mt-3 text-sm leading-6 text-forest/70">A Loteca apura prognósticos de partidas de futebol; não usa dezenas e não tem um horário único de sorteio.</p>
            </div>
          ) : null}
          {result ? (
            <div className="grid gap-6">
              <div>
                <h2 className="font-heading text-2xl font-extrabold text-forest">Concurso {result.contest} {getLotteryArticle(lottery)} {lottery.name}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{getContestDescription(lottery, result)}</p>
              </div>
              <ResultSummary lottery={lottery} result={result} />
              <div>
                <h3 className="mb-3 font-heading text-lg font-extrabold text-forest">Ganhadores e prêmios</h3>
                <PrizeTable prizes={result.prizes} />
                {result.accumulated !== null ? <p className="mt-3 text-xs font-semibold text-forest/65">{result.accumulated ? "Prêmio acumulado para o próximo concurso." : "Não houve acumulação informada."}</p> : null}
              </div>
            </div>
          ) : null}
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a className="inline-flex min-h-11 items-center justify-center rounded-full border border-forest/15 px-5 text-sm font-bold text-forest transition hover:bg-green-soft" href="/ferramentas/loterias">← Voltar aos resultados</a>
          <div className="flex flex-wrap gap-3">
            <a className="inline-flex min-h-11 items-center justify-center rounded-full bg-forest px-5 text-sm font-bold text-white transition hover:bg-forest-deep" href={lottery.officialUrl} rel="noreferrer" target="_blank">Abrir na CAIXA ↗</a>
            <a className="inline-flex min-h-11 items-center justify-center rounded-full px-3 text-xs font-bold text-forest/65 underline decoration-forest/20 underline-offset-4 hover:text-forest" href={CAIXA_SCHEDULE_URL} rel="noreferrer" target="_blank">Cronograma oficial ↗</a>
          </div>
        </div>

        {result ? <p className="text-center text-[10px] leading-5 text-muted-foreground">Resultados fornecidos por API comunitária, sem vínculo oficial ou SLA da CAIXA.</p> : null}
      </div>
    </DrawToolLayout>
  );
}
