"use client";

import { useState, type FormEvent } from "react";
import { ActionButton, IntegerField, ListField } from "../draw-fields";
import { DrawToolLayout } from "../draw-tool-layout";
import { DrawErrors, MAX_RESULTS, parseInteger, readList, shuffle } from "../draw-utils";
import { QuickTool } from "@/lib/quick-tools";

export function TeamsDraw({ tool }: { tool: QuickTool }) {
  const [names, setNames] = useState("");
  const [teamCount, setTeamCount] = useState("2");
  const [errors, setErrors] = useState<DrawErrors>({});
  const [result, setResult] = useState<string[][] | null>(null);

  function update(setter: (value: string) => void, value: string) {
    setter(value);
    setResult(null);
    setErrors({});
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const participants = readList(names);
    const count = parseInteger(teamCount);
    if (!participants.length) return setErrors({ names: "Adicione pelo menos um participante, um por linha." });
    if (count === null || count < 2 || count > MAX_RESULTS) return setErrors({ teamCount: `Informe um número inteiro de equipes entre 2 e ${MAX_RESULTS}.` });
    if (count > participants.length) return setErrors({ teamCount: `Há ${participants.length} participante(s); não é possível formar mais equipes do que pessoas.` });
    try {
      const teams = Array.from({ length: count }, () => [] as string[]);
      shuffle(participants).forEach((person, index) => teams[index % count].push(person));
      setResult(teams);
      setErrors({});
    } catch {
      setErrors({ names: "Não foi possível acessar a fonte aleatória segura deste navegador." });
    }
  }

  return (
    <DrawToolLayout
      tool={tool}
      result={result ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {result.map((team, index) => (
            <section key={index} className="rounded-2xl bg-green-soft p-4" aria-label={`Equipe ${index + 1}`}>
              <h3 className="mb-2 font-heading font-bold text-forest">Equipe {index + 1}<span className="ml-2 text-xs font-medium text-forest/70">{team.length} {team.length === 1 ? "pessoa" : "pessoas"}</span></h3>
              <ul className="grid gap-1 text-sm text-forest">{team.map((person, memberIndex) => <li key={`${person}-${memberIndex}`}>{person}</li>)}</ul>
            </section>
          ))}
        </div>
      ) : null}
    >
      <form onSubmit={submit} className="grid gap-6" noValidate>
        <ListField id="names" label="Participantes" value={names} placeholder={"Ana\nBruno\nCamila\nDiego"} hint="Uma pessoa por linha. As equipes podem diferir por no máximo uma pessoa." error={errors.names} onChange={(value) => update(setNames, value)} />
        <IntegerField id="teamCount" label="Número de equipes" value={teamCount} min={2} max={MAX_RESULTS} error={errors.teamCount} onChange={(value) => update(setTeamCount, value)} />
        <ActionButton animating={false}>Montar equipes</ActionButton>
      </form>
    </DrawToolLayout>
  );
}
