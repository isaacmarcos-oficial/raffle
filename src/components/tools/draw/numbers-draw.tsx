"use client";

import { useRef, useState, type FormEvent } from "react";
import { ActionButton, IntegerField } from "../draw-fields";
import { DrawToolLayout } from "../draw-tool-layout";
import { BIGINT_ONE, DrawErrors, MAX_RANDOM_RANGE, MAX_RESULTS, parseInteger, randomBelow } from "../draw-utils";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { QuickTool } from "@/lib/quick-tools";


export function NumbersDraw({ tool }: { tool: QuickTool }) {
  const [minimum, setMinimum] = useState("1");
  const [maximum, setMaximum] = useState("100");
  const [numberCount, setNumberCount] = useState("1");
  const [errors, setErrors] = useState<DrawErrors>({});
  const [result, setResult] = useState<number[] | null>(null);
  const [drawDate, setDrawDate] = useState<Date | null>(null);

  const [sortAscending, setSortAscending] = useState(true);
  const [revealResultOnClick, setRevealResultOnClick] = useState(false);
  const [enableCountdown, setEnableCountdown] = useState(false);
  const [allowDuplicates, setAllowDuplicates] = useState(false);
  const [blurRangeDisplay, setBlurRangeDisplay] = useState(false);

  const [showCountdownVideo, setShowCountdownVideo] = useState(false);
  const [revealedIndexes, setRevealedIndexes] = useState<number[]>([]);
  const resolveRef = useRef<(() => void) | null>(null);

  function update(setter: (value: string) => void, value: string) {
    setter(value);
    setResult(null);
    setErrors({});
  }

  function revealItem(index: number) {
    if (!revealResultOnClick) return;

    setRevealedIndexes((current) =>
      current.includes(index)
        ? current
        : [...current, index]
    );
  }

  function generateValues(
    min: number,
    max: number,
    count: number
  ): number[] {
    const range = BigInt(max) - BigInt(min) + BIGINT_ONE;

    if (allowDuplicates) {
      const values: number[] = [];

      for (let i = 0; i < count; i++) {
        values.push(Number(BigInt(min) + randomBelow(range)));
      }

      return values;
    }

    const swaps = new Map<bigint, bigint>();
    const values: number[] = [];

    for (let index = 0; index < count; index += 1) {
      const position = BigInt(index);
      const pickedPosition = position + randomBelow(range - position);

      const pickedValue =
        swaps.get(pickedPosition) ?? pickedPosition;

      const currentValue =
        swaps.get(position) ?? position;

      swaps.set(pickedPosition, currentValue);

      values.push(
        Number(BigInt(min) + pickedValue)
      );
    }

    return values;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const min = parseInteger(minimum);
    const max = parseInteger(maximum);
    const count = parseInteger(numberCount);
    if (min === null) return setErrors({ minimum: "Informe um número inteiro seguro para o início do intervalo." });
    if (max === null) return setErrors({ maximum: "Informe um número inteiro seguro para o fim do intervalo." });
    if (min > max) return setErrors({ maximum: "O fim do intervalo precisa ser maior ou igual ao início." });
    const range = BigInt(max) - BigInt(min) + BIGINT_ONE;
    if (range > MAX_RANDOM_RANGE) return setErrors({ maximum: "O intervalo é grande demais. Escolha limites com até 9.007.199.254.740.992 valores possíveis." });
    if (count === null || count < 1 || count > MAX_RESULTS) return setErrors({ numberCount: `Informe uma quantidade inteira entre 1 e ${MAX_RESULTS}.` });
    if (!allowDuplicates && BigInt(count) > range) return setErrors({ numberCount: "A quantidade precisa caber no intervalo sem repetir números." });

    try {
      if (!allowDuplicates && BigInt(count) > range) {
        return setErrors({
          numberCount:
            "A quantidade precisa caber no intervalo sem repetir números.",
        });
      }

      setResult(null);
      setRevealedIndexes([]);

      if (enableCountdown) {
        await new Promise<void>((resolve) => {
          resolveRef.current = resolve;
          setShowCountdownVideo(true);
        });
      }

      let values = generateValues(
        min,
        max,
        count
      );

      if (sortAscending) {
        values.sort((a, b) => a - b);
      }

      setResult(values);
      setDrawDate(new Date());
      setErrors({});
    } catch {
      setErrors({
        maximum:
          "Não foi possível acessar a fonte aleatória segura deste navegador.",
      });
    }
  }

  const formattedDate = drawDate
    ? drawDate.toLocaleString("pt-BR")
    : null;

  const options = [
    {
      id: "sortAscending",
      label: "Ordenar resultados em ordem crescente",
      checked: sortAscending,
      onChange: setSortAscending,
    },
    {
      id: "revealResultOnClick",
      label: "Mostrar resultado final ao clicar no item",
      checked: revealResultOnClick,
      onChange: setRevealResultOnClick,
    },
    {
      id: "enableCountdown",
      label: "Adicionar contagem regressiva",
      checked: enableCountdown,
      onChange: setEnableCountdown,
    },
    {
      id: "allowDuplicates",
      label: "Permitir repetição de números",
      checked: allowDuplicates,
      onChange: setAllowDuplicates,
    },
    {
      id: "blurRangeDisplay",
      label: "Desfocar o intervalo na exibição",
      checked: blurRangeDisplay,
      onChange: setBlurRangeDisplay,
    },
  ];

  return (
    <DrawToolLayout
      tool={tool}
      hasResult={result !== null}
      result={
        !result ? (
          <form onSubmit={submit} className="grid gap-6 " noValidate>
            <div className="grid gap-4 sm:grid-cols-3">

              <IntegerField id="minimum" label="Número mínimo" value={minimum} hint="Incluído no sorteio." error={errors.minimum} onChange={(value) => update(setMinimum, value)} />
              <IntegerField id="maximum" label="Número máximo" value={maximum} hint="Incluído no sorteio." error={errors.maximum} onChange={(value) => update(setMaximum, value)} />
              <IntegerField id="numberCount" label="Quantos números únicos?" value={numberCount} min={1} max={MAX_RESULTS} hint="Nenhum número será repetido." error={errors.numberCount} onChange={(value) => update(setNumberCount, value)} />
            </div>

            <div className="grid gap-3 rounded-2xl border border-forest/10 p-4">
              {options.map((option) => (
                <div
                  key={option.id}
                  className="flex items-center space-x-3"
                >
                  <Checkbox
                    id={option.id}
                    checked={option.checked}
                    onCheckedChange={(checked) =>
                      option.onChange(checked === true)
                    }
                  />

                  <Label
                    htmlFor={option.id}
                    className="cursor-pointer"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>

            <ActionButton animating={false}>Sortear números</ActionButton>
          </form>
        ) : (
          < div className="mx-auto w-full max-w-2xl rounded-3xl border border-forest/10 bg-white p-8 text-center shadow-xl">
            <div className="flex flex-wrap justify-center gap-4">
              {result.map((value, index) => {
                const revealed =
                  !revealResultOnClick ||
                  revealedIndexes.includes(index);

                return (
                  <button
                    key={`${value}-${index}`}
                    type="button"
                    onClick={() => revealItem(index)}
                    className={`flex h-20 w-20 items-center justify-center rounded-full bg-green-soft text-2xl font-bold text-forest shadow-md transition ${blurRangeDisplay && !revealed
                      ? "blur-md"
                      : ""
                      }`}
                  >
                    {revealed ? value : "?"}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 mt-8">
              {formattedDate && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Realizado em {formattedDate}
                </p>
              )}

              <Button variant="forest" size="lg" onClick={() => setResult(null)}>
                Sortear novamente
              </Button>
            </div>
          </div>
        )
      }>


      {showCountdownVideo && (
        <div className="fixed inset-0 z-9999 bg-black">
          <video
            autoPlay
            playsInline
            className="h-full w-full object-cover"
            onEnded={() => {
              setShowCountdownVideo(false);
              resolveRef.current?.();
            }}
          >
            <source src="/videos/countdown.mp4" type="video/mp4" />
          </video>
        </div>
      )}
    </DrawToolLayout >
  );
}
