"use client";

import { useState, type FormEvent } from "react";
import { DrawErrors, readList, shuffle } from "../draw-utils";
import { ActionButton, ListField } from "../draw-fields";
import { DrawToolLayout } from "../draw-tool-layout";
import { QuickTool } from "@/lib/quick-tools";

export function ConnectedListsDraw({ tool }: { tool: QuickTool }) {
  const [leftList, setLeftList] = useState("");
  const [rightList, setRightList] = useState("");
  const [errors, setErrors] = useState<DrawErrors>({});
  const [result, setResult] = useState<[string, string][] | null>(null);

  function update(setter: (value: string) => void, value: string) {
    setter(value);
    setResult(null);
    setErrors({});
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const left = readList(leftList);
    const right = readList(rightList);
    if (!left.length) return setErrors({ leftList: "Adicione pelo menos um item à primeira lista." });
    if (!right.length) return setErrors({ rightList: "Adicione pelo menos um item à segunda lista." });
    if (left.length !== right.length) return setErrors({ rightList: `As listas precisam ter o mesmo tamanho (${left.length} item(ns) na primeira e ${right.length} na segunda).` });
    try {
      const mixedLeft = shuffle(left);
      const mixedRight = shuffle(right);
      setResult(mixedLeft.map((item, index) => [item, mixedRight[index]]));
      setErrors({});
    } catch {
      setErrors({ leftList: "Não foi possível acessar a fonte aleatória segura deste navegador." });
    }
  }

  return (
    <DrawToolLayout
      tool={tool}
      result={result ? (
        <ol className="grid gap-2 sm:grid-cols-2">
          {result.map(([first, second], index) => (
            <li key={`${first}-${second}-${index}`} className="flex min-w-0 items-center gap-3 rounded-2xl bg-green-soft px-4 py-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-xs font-bold text-forest">{index + 1}</span>
              <span className="min-w-0 flex-1 truncate font-semibold text-forest">{first}</span>
              <span aria-hidden="true" className="text-forest/55">↔</span>
              <span className="min-w-0 flex-1 truncate text-right font-semibold text-forest">{second}</span>
            </li>
          ))}
        </ol>
      ) : null}
    >
      <form onSubmit={submit} className="grid gap-6" noValidate>
        <div className="grid gap-5 md:grid-cols-2">
          <ListField id="leftList" label="Lista 1" value={leftList} placeholder={"Maçã\nBanana\nLaranja"} hint="Adicione um item por linha." error={errors.leftList} onChange={(value) => update(setLeftList, value)} />
          <ListField id="rightList" label="Lista 2" value={rightList} placeholder={"Vermelho\nVerde\nAmarelo"} hint="Precisa ter a mesma quantidade de itens da lista 1." error={errors.rightList} onChange={(value) => update(setRightList, value)} />
        </div>
        <ActionButton animating={false}>Combinar listas</ActionButton>
      </form>
    </DrawToolLayout>
  );
}
