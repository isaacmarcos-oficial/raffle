"use client";
import { useState, type FormEvent } from "react";
import { ActionButton } from "../draw-fields";
import { DrawToolLayout } from "../draw-tool-layout";
import { DrawErrors, randomIndex } from "../draw-utils";
import { useDrawAnimation } from "../use-draw-animation";
import { QuickTool } from "@/lib/quick-tools";

type CoinSide = "Cara" | "Coroa";

export function CoinFlipDraw({ tool }: { tool: QuickTool }) {
  const [errors, setErrors] = useState<DrawErrors>({});
  const [result, setResult] = useState<CoinSide | null>(null);
  const { animating, startAnimation } = useDrawAnimation();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const value: CoinSide = randomIndex(2) === 0 ? "Cara" : "Coroa";
      setResult(null);
      setErrors({});
      startAnimation(() => setResult(value));
    } catch {
      setErrors({ coin: "Não foi possível acessar a fonte aleatória segura deste navegador." });
    }
  }

  return (
    <DrawToolLayout
      tool={tool}
      result={result ? <p className="rounded-2xl bg-green-soft px-5 py-4 text-2xl font-extrabold text-forest">{result}</p> : null}
      resultHeading="Resultado do lançamento"
      animating={animating}
      animationMessage="A moeda está no ar…"
    >
      <form onSubmit={submit} className="grid justify-items-center gap-6 py-3" noValidate>
        <div className={`grid size-36 place-items-center rounded-full border-[7px] border-white bg-green shadow-[0_14px_40px_rgba(21,61,50,0.16)] ring-1 ring-forest/10 sm:size-40 ${animating ? "animate-spin" : ""}`} aria-hidden="true">
          <span className="font-heading text-2xl font-extrabold tracking-tight text-forest">{result ?? "?"}</span>
        </div>
        <p className="text-center text-sm text-muted-foreground">Pense na sua pergunta e lance a moeda.</p>
        {errors.coin ? <p id="coin-error" className="text-sm font-medium text-destructive" role="alert">{errors.coin}</p> : null}
        <ActionButton animating={animating}>Lançar moeda</ActionButton>
      </form>
    </DrawToolLayout>
  );
}
