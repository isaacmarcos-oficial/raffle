import { CoinFlipDraw } from "./draw/coin-flip-draw";
import { ConnectedListsDraw } from "./draw/connected-lists-draw";
import { NamesDraw } from "./draw/names-draw";
import { NumbersDraw } from "./draw/numbers-draw";
import { RouletteDraw } from "./draw/roulette-draw";
import { TeamsDraw } from "./draw/teams-draw";
import { BingoCards } from "./draw/bingo-cards";
import { QuickTool } from "@/lib/quick-tools";

export function QuickDrawTool({ tool }: { tool: QuickTool }) {
  switch (tool.slug) {
    case "numeros":
      return <NumbersDraw tool={tool} />;
    case "nomes":
      return <NamesDraw tool={tool} />;
    case "listas-conectadas":
      return <ConnectedListsDraw tool={tool} />;
    case "equipes":
      return <TeamsDraw tool={tool} />;
    case "roleta":
      return <RouletteDraw tool={tool} />;
    case "cara-ou-coroa":
      return <CoinFlipDraw tool={tool} />;
    case "cartelas-de-bingo":
      return <BingoCards tool={tool} />
  }
}
