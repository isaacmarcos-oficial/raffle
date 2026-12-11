"use client"
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Printer, RefreshCw, Sparkles, Upload, X } from "lucide-react";
import { DrawToolLayout } from "../draw-tool-layout";
import { TicketMark } from "@/app/_components/brand";
import { QuickTool } from "@/lib/quick-tools";

type BingoMode = "numbers" | "words";
type WordLayout = "free" | "byLetter";
type PrintTone = "color" | "mono";
type PrintTarget = "cards" | "draw";
type CardValue = string | number;
type BingoCard = { id: number; cells: CardValue[] };

const sampleWords = ["Alegria", "Amigos", "Abraço", "Aventura", "Brincadeira", "Bolo", "Confete", "Dança", "Família", "Festa", "Felicidade", "Foto", "Música", "Presente", "Risada", "Sorte", "Surpresa", "União", "Viagem", "Vitória", "Carinho", "Comemoração", "Encontro", "Memória", "Diversão", "Coração", "Brilho", "Celebração", "Grito", "História"];
const numberLabels = ["B", "I", "N", "G", "O"];
const numberColumns = [[1, 15], [16, 30], [31, 45], [46, 60], [61, 75]] as const;

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

function getWords(value: string) {
  return [...new Set(value.split(/[,\n;]+/).map((word) => word.trim()).filter(Boolean))];
}

function makeNumberCard(): BingoCard {
  const cells: CardValue[] = [];
  numberColumns.forEach(([start, end], column) => {
    const values = Array.from({ length: end - start + 1 }, (_, index) => start + index);
    shuffle(values).slice(0, 5).sort((a, b) => a - b).forEach((value, row) => { cells[row * 5 + column] = value; });
  });
  cells[12] = "LIVRE";
  return { id: Date.now() + Math.random(), cells };
}

function makeWordCard(words: string[], layout: WordLayout, groupedWords: string[][]): BingoCard {
  const cells: CardValue[] = [];
  if (layout === "byLetter") {
    numberLabels.forEach((_, column) => {
      const columnWords = shuffle(groupedWords[column] ?? []);
      for (let row = 0; row < 5; row += 1) {
        const position = row * 5 + column;
        cells[position] = position === 12 ? "LIVRE" : columnWords[row % Math.max(1, columnWords.length)] ?? "Sua palavra";
      }
    });
  } else {
    const picked = shuffle(words).slice(0, 24);
    let wordIndex = 0;
    for (let index = 0; index < 25; index += 1) {
      cells[index] = index === 12 ? "LIVRE" : picked[wordIndex++ % Math.max(1, picked.length)] ?? "Sua palavra";
    }
  }
  return { id: Date.now() + Math.random(), cells };
}

function buildCards(mode: BingoMode, quantity: number, words: string[], layout: WordLayout, groupedWords: string[][]) {
  return Array.from({ length: quantity }, () => mode === "numbers" ? makeNumberCard() : makeWordCard(words, layout, groupedWords));
}

function Artwork({ imageUrl }: { imageUrl: string }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [imageUrl]);
  if (imageUrl && !failed)
    return <img src={imageUrl} alt="Imagem central" onError={() => setFailed(true)} className="size-full min-h-8 rounded-md object-cover grayscale-0 print:[print-color-adjust:exact]" />;

  return <span className="grid size-7 place-items-center rounded-full bg-white text-current">
    <TicketMark />
    {/* <Sparkles className="size-4" /> */}
  </span>;
}

function BingoCardView({ card, tone, imageUrl, mode, index, cardsPerPage }: { card: BingoCard; tone: PrintTone; imageUrl: string; mode: BingoMode; index: number; cardsPerPage: number }) {
  const pageBreak = index > 0 && index % cardsPerPage === 0;
  const accent = tone === "mono" ? "bg-zinc-700 text-zinc-700" : "bg-forest text-forest";
  return (
    <article className={cn("min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-white p-3 shadow-sm print:break-inside-avoid print:rounded-[2mm] print:border-[.35mm] print:p-[4mm] print:shadow-none", pageBreak && "print:break-before:page", tone === "mono" && "grayscale")}>
      <div className="mb-2 flex items-center justify-between"><span className={cn("text-[8px] font-black tracking-[.14em]", tone === "mono" ? "text-zinc-700" : "text-forest")}>RAFFLE | by IGNIS HUB</span><span className="font-mono text-[8px] text-zinc-800">#{String(card.id).slice(-3)}</span></div>
      <div className="mb-1 grid grid-cols-5 gap-1 text-center" aria-hidden="true">
        {numberLabels.map((letter) => <span key={letter} className={cn("rounded-t-md py-1 text-xs font-black text-white", accent.split(" ")[0])}>{letter}</span>)}
      </div>
      <div className="grid grid-cols-5 gap-1">
        {card.cells.map((cell, cellIndex) => {
          const free = cellIndex === 12;
          return <div key={`${card.id}-${cellIndex}`} className={cn("grid min-h-9 place-items-center overflow-hidden rounded border border-zinc-200 p-1 text-center text-sm font-extrabold leading-tight", mode === "words" && "min-h-10 text-[10px]", free && cn("border-transparent", tone === "mono" ? "bg-zinc-100 text-zinc-700" : "bg-green-soft text-forest"))}>
            {free ? <Artwork imageUrl={imageUrl} /> : cell}
          </div>;
        })}
      </div>
      <div className="mt-2 flex justify-between text-[8px] text-zinc-800 print:mt-[2mm]">
        <span>raffle.ignishub.com.br</span>
        <span className="tracking-widest">•••</span>
      </div>
    </article>
  );
}

function DrawPreview({ mode, words, layout, groupedWords }: { mode: BingoMode; words: string[]; layout: WordLayout; groupedWords: string[][] }) {
  const items = mode === "numbers" ? Array.from({ length: 75 }, (_, index) => index + 1) : words;
  const grouped = mode === "numbers" || layout === "byLetter";
  return (
    <Card className="border-zinc-200 bg-white print:border-0 print:shadow-none">
      <CardHeader className="flex-row items-end justify-between space-y-0 border-b-2 border-zinc-900 px-5 pb-4 pt-5 print:mb-[6mm] print:border-b-[.5mm] print:px-0 print:py-0 print:hidden">
        <div>
          <Badge variant="outline" className="text-[10px] uppercase tracking-[.16em]">
            Lista de sorteio
          </Badge>
          <CardTitle className="mt-2 text-2xl tracking-tight print:text-[19pt]">
            {mode === "numbers" ? "Números do bingo" : "Palavras do bingo"}
          </CardTitle>
        </div>
        <Badge variant="secondary">{items.length} itens</Badge>
      </CardHeader>
      <CardContent className="p-5 print:px-0 print:py-0 print:pt-0">
        {grouped ?
          <div className="grid gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-[4mm]">
            {numberLabels.map((letter, groupIndex) => {
              const group = mode === "numbers" ? Array.from({ length: 15 }, (_, index) => numberColumns[groupIndex][0] + index) : groupedWords[groupIndex] ?? [];
              return <section key={letter} className="overflow-hidden rounded-lg border border-zinc-200 print:break-inside-avoid print:border-zinc-800">
                <div className={cn("flex items-center gap-2 px-3 py-2 bg-green-soft", [groupIndex])}>

                  <strong className="text-xs">{mode === "numbers" ? `Números da coluna` : `Palavras da coluna`}
                  </strong>
                  <span className="grid size-6 place-items-center rounded-md bg-green text-xs font-black">
                    {letter}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 p-2">
                  {group.map((item, index) =>
                    <div key={`${letter}-${item}-${index}`} className="flex min-h-8 items-center gap-2 rounded border border-zinc-200 px-2 text-xs font-semibold print:min-h-[8mm] print:text-[8pt]">
                      <span className="size-3 rounded-sm border border-zinc-800 print:size-[3.5mm]" />{item}
                    </div>
                  )}
                </div>
              </section>;
            })}
          </div> :
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 print:grid-cols-3 print:gap-[2mm]">
            {items.map((item, index) =>
              <div key={`${item}-${index}`} className="flex min-h-9 items-center gap-2 rounded border border-zinc-200 px-2 text-xs font-semibold print:min-h-[10mm] print:text-[9pt]">
                <span className="size-3 rounded-sm border border-zinc-800 print:size-[3.5mm]" />
                {item}
              </div>
            )}
          </div>
        }
      </CardContent>
    </Card>
  )
}

export function BingoCards({ tool }: { tool: QuickTool }) {
  const [title, setTitle] = useState("Festa Junina da Família");
  const [mode, setMode] = useState<BingoMode>("numbers");
  const [quantity, setQuantity] = useState(6);
  const [tone, setTone] = useState<PrintTone>("color");
  const [cardsPerPage, setCardsPerPage] = useState(6);
  const [imageUrl, setImageUrl] = useState("");
  const [wordsText, setWordsText] = useState(sampleWords.join("\n"));
  const [layout, setLayout] = useState<WordLayout>("free");
  const [cards, setCards] = useState<BingoCard[]>(() => buildCards("numbers", 6, sampleWords, "free", []));
  const [printTarget, setPrintTarget] = useState<PrintTarget>("cards");
  const [mobileStep, setMobileStep] = useState<"config" | "preview">("config");
  const uploadRef = useRef<HTMLInputElement>(null);
  const words = useMemo(() => getWords(wordsText), [wordsText]);
  const groupedWords = useMemo(() => numberLabels.map((_, column) => words.filter((_, index) => index % 5 === column)), [words]);
  const validWords = layout === "byLetter" ? words.length >= 25 : words.length >= 24;

  const regenerate = () => { setCards(buildCards(mode, Math.max(1, Math.min(30, quantity)), words, layout, groupedWords)); setMobileStep("preview"); };
  const changeMode = (next: BingoMode) => { setMode(next); setCards(buildCards(next, Math.max(1, Math.min(30, quantity)), words, layout, groupedWords)); };
  const changeLayout = (next: WordLayout) => { setLayout(next); setCards(buildCards("words", Math.max(1, Math.min(30, quantity)), words, next, groupedWords)); };
  const print = (target: PrintTarget) => { setPrintTarget(target); window.setTimeout(() => window.print(), 80); };
  const upload = (file?: File) => { if (!file) return; const reader = new FileReader(); reader.addEventListener("load", () => typeof reader.result === "string" && setImageUrl(reader.result)); reader.readAsDataURL(file); };

  return (
    <DrawToolLayout
      tool={tool}
      result={null}
    >
      <div className="mb-4 grid grid-cols-2 gap-1 rounded-lg bg-zinc-200 p-1 sm:hidden print:hidden">
        <Button size="sm" variant={mobileStep === "config" ? "secondary" : "ghost"} onClick={() => setMobileStep("config")}>
          1. Configurar
        </Button>
        <Button size="sm" variant={mobileStep === "preview" ? "secondary" : "ghost"} onClick={() => setMobileStep("preview")}>
          2. Conferir e imprimir
        </Button>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[365px_minmax(0,1fr)]">
        <Card className={cn("border-zinc-200 bg-[#fafff8] print:hidden", mobileStep === "preview" && "hidden sm:flex")}>
          <CardHeader className="flex-row items-start justify-between space-y-0 border-b px-6 pb-5">
            <div>
              <Badge variant="outline" className="text-[10px] tracking-[.16em]">Passo 01
              </Badge>
              <CardTitle className="mt-2 text-xl font-bold">Configure seu bingo</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="space-y-5 px-6">
            <div className="space-y-2">
              <Label htmlFor="title">Nome do bingo</Label>
              <Input id="title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Ex.: Bingo da família" />
              <p className="text-xs text-zinc-500">Aparece no topo da sua folha.</p>
            </div>

            <div className="space-y-2">
              <Label>Tipo de cartela</Label>
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-zinc-100 p-1">
                <Button size="sm" variant={mode === "numbers" ? "secondary" : "ghost"} onClick={() => changeMode("numbers")}>
                  # Números
                </Button>

                <Button size="sm" variant={mode === "words" ? "secondary" : "ghost"} onClick={() => changeMode("words")}>
                  Aa Palavras
                </Button>
              </div>
            </div>

            {mode === "words" &&
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Organização</Label>
                  <Badge variant="outline">{words.length} palavras</Badge>
                </div>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-zinc-100 p-1">
                  <Button size="sm" variant={layout === "free" ? "secondary" : "ghost"} onClick={() => changeLayout("free")}>
                    Embaralhadas
                  </Button>
                  <Button size="sm" variant={layout === "byLetter" ? "secondary" : "ghost"} onClick={() => changeLayout("byLetter")}>
                    Agrupar BINGO
                  </Button>
                </div>
              </div>
            }

            {mode === "words" &&
              <div className="space-y-2">
                <Label htmlFor="words">
                  {layout === "byLetter" ? "Palavras na ordem B-I-N-G-O" : "Palavras para as cartelas"}
                </Label>
                <p className="text-xs leading-5 text-zinc-500">
                  {layout === "byLetter" ? "1ª palavra em B, 2ª em I, 3ª em N, 4ª em G, 5ª em O; depois repete." : "Adicione pelo menos 24 palavras diferentes. Elas serão distribuídas de forma embaralhada."}
                </p>
                <Textarea id="words" value={wordsText} onChange={(event) => setWordsText(event.target.value)} rows={layout === "byLetter" ? 8 : 6} placeholder="Uma palavra por linha" />
                {!validWords &&
                  <p className="text-xs text-red-600">{layout === "byLetter" ? "Inclua pelo menos 25 palavras." : "Inclua pelo menos 24 palavras."}</p>
                }
              </div>
            }

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="quantity">Cartelas</Label>
                <div className="flex items-center gap-2">
                  <Input id="quantity" type="number" min={1} max={30} value={quantity} onChange={(event) => setQuantity(Math.max(1, Math.min(30, Number(event.target.value) || 1)))} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Estilo</Label>
                <div className="flex gap-1">
                  <Button size="sm" variant={tone === "color" ? "secondary" : "outline"} onClick={() => setTone("color")}>Colorido</Button>
                  <Button size="sm" variant={tone === "mono" ? "secondary" : "outline"} onClick={() => setTone("mono")}>P&amp;B</Button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>
                Imagem central
                <span className="font-normal text-zinc-800">opcional</span>
              </Label>
              {imageUrl ?
                <div className="flex items-center gap-2 rounded-md border p-2">
                  <img src={imageUrl} alt="Prévia" className="size-10 rounded object-cover" onError={() => setImageUrl("")} />
                  <span className="flex-1 text-xs text-zinc-600">Imagem adicionada</span>
                  <Button variant="ghost" size="icon-sm" onClick={() => setImageUrl("")}><X className="size-4" />
                  </Button></div> : <div className="flex flex-wrap items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => uploadRef.current?.click()}>
                    <Upload className="size-4" />
                    Upload
                  </Button>
                  <span className="text-xs text-zinc-800">ou</span>
                  <div className="flex min-w-0 flex-1 items-center gap-1">
                    <Input aria-label="URL da imagem central" placeholder="Cole uma URL" value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} />
                  </div>
                </div>
              }

              <input ref={uploadRef} className="hidden" type="file" accept="image/*" onChange={(event) => upload(event.target.files?.[0])} />
              <p className="flex gap-2 text-xs text-zinc-500">
                <Sparkles className="size-4 shrink-0 text-forest" />
                Use uma imagem quadrada para um resultado melhor.</p>
            </div>
          </CardContent>

          <CardFooter className="flex-col items-stretch gap-3">
            <Button variant="forest" className="w-full" onClick={regenerate} disabled={mode === "words" && !validWords}>
              <RefreshCw className="size-4" /> Gerar novas cartelas
            </Button>
          </CardFooter>
        </Card>

        {/* PASSO 2 */}
        <section className={cn("min-w-0", mobileStep === "config" && "hidden sm:block")}>
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end print:hidden">
            <div>
              <Badge variant="outline" className="text-[10px] tracking-[.16em] text-forest">Passo 02</Badge>
              <h2 className="mt-2 text-xl font-bold">Confira a sua criação</h2>
            </div>

          </div>

          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center print:hidden">
            <div className="flex rounded-lg bg-paper p-1">
              {[6, 4, 1].map((value) =>
                <Button key={value} size="sm" variant={cardsPerPage === value ? "secondary" : "ghost"} onClick={() => setCardsPerPage(value)}>
                  {value} por folha
                </Button>
              )}
            </div>

            <div className="flex gap-2">
              <Button variant={printTarget === "draw" ? "lime" : "outline"} size="sm" onClick={() => setPrintTarget("draw")}>
                <Printer className="size-4" />
                Sorteio
              </Button>

              <Button variant={printTarget === "cards" ? "lime" : "outline"} size="sm" onClick={() => setPrintTarget("cards")}>
                <Printer className="size-4" />
                Sorteio
              </Button>

              <Button variant="forest" size="sm" onClick={() => print(printTarget)}>
                <Printer className="size-4" />
                Imprimir
              </Button>
            </div>
          </div>

          <div className="min-h-125 rounded-xl border border-zinc-200 bg-zinc-100 p-4 print:min-h-0 print:border-0 print:bg-white print:p-0">
            {printTarget === "cards" ?
              <div className={cn("grid gap-4", cardsPerPage === 6 ?
                "grid-cols-2 lg:grid-cols-3 print:grid-cols-2" :
                cardsPerPage === 4 ? "grid-cols-2 print:grid-cols-2" :
                  "grid-cols-1 print:grid-cols-1")}>
                {cards.map((card, index) =>
                  <BingoCardView key={card.id} card={card} tone={tone} imageUrl={imageUrl} mode={mode} index={index} cardsPerPage={cardsPerPage} />
                )}
              </div> :
              <DrawPreview mode={mode} words={words} layout={layout} groupedWords={groupedWords} />
            }
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 text-xs text-zinc-500 print:hidden"><span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-forest" />Prévia atualizada</span>
            <Button variant="link" size="sm" onClick={() => setCards(buildCards(mode, quantity, words, layout, groupedWords))}>
              Gerar outra combinação
            </Button>
          </div>
        </section>
      </div>
    </DrawToolLayout>
  )
}
