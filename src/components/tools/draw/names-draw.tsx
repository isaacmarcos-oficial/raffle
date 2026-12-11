"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ActionButton, IntegerField, ListField } from "../draw-fields";
import { DrawToolLayout } from "../draw-tool-layout";
import { DrawErrors, MAX_RESULTS, parseInteger, readList, shuffle } from "../draw-utils";
import { QuickTool } from "@/lib/quick-tools";

export function NamesDraw({ tool }: { tool: QuickTool }) {
  const [names, setNames] = useState("");
  const [winnerCount, setWinnerCount] = useState("1");
  const [fileMessage, setFileMessage] = useState("");
  const [errors, setErrors] = useState<DrawErrors>({});
  const [result, setResult] = useState<string[] | null>(null);

  const [drawDate, setDrawDate] = useState<Date | null>(null);

  function update(setter: (value: string) => void, value: string) {
    setter(value);
    setResult(null);
    setErrors({});
    setFileMessage("");
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".txt")) {
      setErrors({ file: "Escolha um arquivo com extensão .txt." });
      setFileMessage("");
      return;
    }

    try {
      const contents = await file.text();
      if (!readList(contents).length) {
        setErrors({ file: "O arquivo não contém nomes. Adicione um nome por linha e tente novamente." });
        setFileMessage("");
        return;
      }
      update(setNames, contents);
      setFileMessage(`Lista preenchida com o conteúdo local de “${file.name}”.`);
    } catch {
      setErrors({ file: "Não foi possível ler o arquivo neste navegador. Tente outro arquivo .txt." });
      setFileMessage("");
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entries = readList(names);
    const count = parseInteger(winnerCount);
    if (!entries.length) return setErrors({ names: "Adicione pelo menos um nome, um por linha." });
    if (count === null || count < 1 || count > MAX_RESULTS) return setErrors({ winnerCount: `Informe uma quantidade inteira entre 1 e ${MAX_RESULTS}.` });
    if (count > entries.length) return setErrors({ winnerCount: `Há ${entries.length} nome(s) na lista; escolha uma quantidade menor ou igual a esse total.` });
    try {
      setResult(shuffle(entries).slice(0, count));
      setErrors({});
    } catch {
      setErrors({ names: "Não foi possível acessar a fonte aleatória segura deste navegador." });
    }
  }

  return (
    <DrawToolLayout
      tool={tool}
      hasResult={result !== null}
      result={result ? (
        <div className="flex flex-wrap gap-3">
          {result.map((value, index) => <span key={`${value}-${index}`} className="rounded-2xl bg-green-soft px-4 py-3 text-lg font-bold text-forest">{value}</span>)}
        </div>
      ) : null}
    >
      <form onSubmit={submit} className="grid gap-6" noValidate>
        <ListField id="names" label="Lista de nomes" value={names} placeholder={"Ana\nBruno\nCamila"} hint="Cada linha é uma entrada. Linhas vazias são ignoradas; nomes repetidos contam como entradas diferentes." error={errors.names} onChange={(value) => update(setNames, value)} />
        <div className="grid gap-2">
          <label htmlFor="names-file" className="text-sm font-semibold text-forest">Ou escolha uma lista .txt</label>
          <input
            id="names-file"
            type="file"
            accept=".txt,text/plain"
            onChange={(event) => { void handleFileChange(event); }}
            aria-describedby="names-file-hint"
            aria-invalid={Boolean(errors.file)}
            className="block w-full cursor-pointer rounded-2xl border border-input bg-white text-sm text-foreground file:mr-4 file:cursor-pointer file:border-0 file:bg-green-soft file:px-4 file:py-3 file:font-semibold file:text-forest hover:file:bg-green"
          />
          <p id="names-file-hint" className="text-xs leading-5 text-muted-foreground">O arquivo é lido localmente para preencher a lista; não é enviado nem armazenado.</p>
          {errors.file ? <p className="text-sm font-medium text-destructive" role="alert">{errors.file}</p> : null}
          {fileMessage ? <p className="text-sm font-medium text-forest" role="status" aria-live="polite">{fileMessage}</p> : null}
        </div>
        <IntegerField id="winnerCount" label="Quantos vencedores?" value={winnerCount} min={1} max={MAX_RESULTS} hint={`Escolha até ${MAX_RESULTS} vencedores, sem repetir entradas.`} error={errors.winnerCount} onChange={(value) => update(setWinnerCount, value)} />
        <ActionButton animating={false}>Sortear nomes</ActionButton>
      </form>
    </DrawToolLayout>
  );
}
