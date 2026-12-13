import type { LotteryDefinition, LotteryResult, PrizeTier } from "@/lib/lotteries";
import { formatPrize, getLotteryArticle } from "@/lib/lotteries";
import { Award, CircleDollarSign } from "lucide-react";

function NumberBall({ children }: { children: string }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-forest/10 bg-paper font-heading text-sm font-extrabold tabular-nums text-forest shadow-sm sm:size-11">
      {children}
    </span>
  );
}

export function ResultNumbers({ lottery, result }: { lottery: LotteryDefinition; result: LotteryResult }) {
  if (lottery.format === "federal") {
    return (
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Bilhetes sorteados na Loteria Federal">
        {result.numbers.map((ticket, index) => (
          <div className="rounded-xl border border-forest/10 bg-paper px-3 py-2" key={`${ticket}-${index}`}>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.13em] text-forest/50">{index + 1}º prêmio</p>
            <p className="mt-1 font-heading text-lg font-extrabold tracking-[0.08em] text-forest">{ticket}</p>
          </div>
        ))}
      </div>
    );
  }

  if (lottery.format === "super-sete") {
    return (
      <div className="grid grid-cols-7 gap-1.5" aria-label="Dígitos sorteados nas sete colunas do Super Sete">
        {result.numbers.slice(0, 7).map((digit, index) => (
          <div className="min-w-0 rounded-xl border border-forest/10 bg-paper p-1.5 text-center" key={`${digit}-${index}`}>
            <span className="block text-[8px] font-bold uppercase text-forest/45">Col. {index + 1}</span>
            <span className="mt-1 grid aspect-square place-items-center rounded-full bg-white font-heading text-sm font-extrabold text-forest shadow-sm sm:text-base">{digit}</span>
          </div>
        ))}
      </div>
    );
  }

  if (lottery.format === "double-draw") {
    const firstDraw = result.numbers.slice(0, 6);
    const secondDraw = result.numbers.slice(6, 12);
    return (
      <div className="grid gap-3">
        {[{ title: "1º sorteio", values: firstDraw }, { title: "2º sorteio", values: secondDraw }].map((draw) => (
          <div key={draw.title}>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-forest/50">{draw.title}</p>
            <div className="flex flex-wrap gap-1.5">{draw.values.map((number, index) => <NumberBall key={`${number}-${index}`}>{number}</NumberBall>)}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-1.5" aria-label={`Números sorteados no concurso ${result.contest}`}>
        {result.numbers.map((number, index) => <NumberBall key={`${number}-${index}`}>{number}</NumberBall>)}
      </div>
      {lottery.format === "mais-milionaria" && result.trevos.length > 0 ? (
        <div className="mt-3">
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-forest/50">Trevos</p>
          <div className="flex flex-wrap gap-1.5">{result.trevos.map((trevo, index) => <span className="grid size-9 place-items-center rounded-lg bg-green-soft font-heading text-sm font-extrabold text-forest" key={`${trevo}-${index}`}>{trevo}</span>)}</div>
        </div>
      ) : null}
      {lottery.slug === "diadesorte" && result.monthOfLuck ? (
        <p className="mt-3 rounded-xl bg-green-soft/70 px-3 py-2 text-xs font-bold text-forest">Mês da Sorte: {result.monthOfLuck}</p>
      ) : lottery.slug === "timemania" && result.heartTeam ? (
        <p className="mt-3 rounded-xl bg-green-soft/70 px-3 py-2 text-xs font-bold text-forest">Time do Coração: {result.heartTeam}</p>
      ) : null}
    </div>
  );
}

export function PrizeTable({ prizes }: { prizes: PrizeTier[] }) {
  if (prizes.length === 0) {
    return <p className="rounded-xl bg-paper p-4 text-sm text-muted-foreground">A fonte não trouxe as faixas de premiação deste concurso.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-forest/10">
      <table className="w-full min-w-105 border-collapse text-left text-xs">
        <thead className="bg-paper text-[10px] uppercase tracking-widest text-forest/55">
          <tr>
            <th className="w-14 px-3 py-3 font-extrabold">Faixa</th>
            <th className="flex justify-center items-center w-full py-3 text-center font-extrabold"><Award className="size-4" /></th>
            <th className="w-24 px-4 py-3 text-center font-extrabold"><CircleDollarSign className="size-4" /></th>
          </tr>
        </thead>
        <tbody>
          {prizes.map((prize, index) => (
            <tr className="border-t border-forest/8 bg-white" key={`${prize.description}-${index}`}>
              <th className="w-14 px-4 py-3 font-semibold text-forest" scope="row">{prize.description}</th>
              <td className="w-14 px-3 py-3  text-center tabular-nums text-forest/75">{new Intl.NumberFormat("pt-BR").format(prize.winners)}</td>
              <td className="w-24 px-3 py-3 text-left font-bold tabular-nums text-forest">{formatPrize(prize.prize)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ResultSummary({ lottery, result }: { lottery: LotteryDefinition; result: LotteryResult }) {
  return (
    <div className="grid gap-4">
      <p className="text-sm font-extrabold text-forest">Concurso {result.contest} {getLotteryArticle(lottery)} {lottery.name}</p>
      <ResultNumbers lottery={lottery} result={result} />
      {result.local ? <p className="text-[11px] text-muted-foreground">Local informado: {result.local}</p> : null}
    </div>
  );
}
