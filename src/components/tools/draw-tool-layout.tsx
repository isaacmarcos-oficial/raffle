"use client"
import type { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brand } from "@/app/_components/brand";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { QuickTool } from "@/lib/quick-tools";

type DrawToolLayoutProps = {
  tool: QuickTool;
  children: ReactNode;
  hasResult?: boolean
  result?: ReactNode;
  resultHeading?: string;
  animating?: boolean;
  animationMessage?: string;
};

export function DrawToolLayout({
  tool,
  children,
  result,
  resultHeading = "Resultado do sorteio",
  hasResult,
  animating = false,
  animationMessage,
}: DrawToolLayoutProps) {

  console.log(tool)

  const router = useRouter()

  if (hasResult) {
    return (
      <main className="min-h-screen bg-paper text-foreground">
        <header className="border-b border-forest/10 bg-paper/95 print:hidden">
          <div onClick={() => router.push("/")} className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <div onClick={() => router.push("/#inicio")}><Brand /></div>
            <Button
              onClick={() => router.push("/#ferramentas")}
              className="rounded-full px-3 py-2 text-sm font-semibold text-forest transition hover:bg-green-soft"
            >
              ← <span className="hidden sm:inline">Voltar para</span> ferramentas
            </Button>
          </div>
        </header>

        <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-4xl items-center justify-center px-5 py-12">
          <Card className="w-full rounded-3xl border-0 bg-white p-8 text-center shadow-[0_18px_60px_rgba(21,61,50,0.08)] ring-1 ring-forest/8">
            <CardHeader className="pb-2 print:hidden">
              <CardTitle className="text-3xl font-extrabold text-forest">
                {resultHeading}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-8">
              {result}
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-paper text-foreground">
      <header className="border-b border-forest/10 bg-paper/95 print:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div onClick={() => router.push("/#inicio")}>
            <Brand />
          </div>
          <Button onClick={() => router.push("/#ferramentas")} className="rounded-full px-3 py-2 text-sm font-semibold text-forest transition hover:bg-green-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            ← <span className="hidden sm:inline">Voltar para</span> ferramentas
          </Button>
        </div>
      </header>

      <div className="mx-auto w-full flex flex-col max-w-6xl gap-7 px-5 py-8 sm:px-8 sm:py-12 lg:items-start print:p-0">
        <section className="flex w-full flex-col gap-6 ">
          <div className="max-w-2xl print:hidden">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-forest"><span aria-hidden="true" className="size-2 rounded-full bg-forest" />Ferramenta gratuita</p>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">{tool.title}</h1>
            <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">{tool.description}</p>
          </div>

          <Card className="w-full gap-0 rounded-3xl border-0 bg-white py-0 shadow-[0_18px_60px_rgba(21,61,50,0.08)] ring-1 ring-forest/8 print:p-0">
            <CardHeader className="border-b border-forest/8 px-5 py-5 sm:px-7 print:hidden">
              <CardTitle className="text-lg font-bold text-forest">Prepare seu sorteio</CardTitle>
              <CardDescription>{tool.instructions}</CardDescription>
            </CardHeader>
            <CardContent className="px-5 py-6 sm:px-7 sm:py-7 print:p-0">
              {children}
              {result ? (
                <section className="mt-7 grid gap-3 border-t border-forest/10 pt-6" aria-live="polite" aria-atomic="true">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading text-lg font-extrabold text-forest">{resultHeading}</h2>
                    <span className="rounded-full bg-green-soft px-3 py-1 text-xs font-semibold text-forest">Pronto</span>
                  </div>
                  {result}
                  <p className="text-xs text-muted-foreground">Você pode ajustar as opções e sortear novamente.</p>
                </section>
              ) : animating ? (
                <p className="mt-6 border-t border-forest/10 pt-5 text-sm font-semibold text-forest" role="status" aria-live="polite">{animationMessage}</p>
              ) : null}
            </CardContent>
          </Card>
        </section>

        <section className="grid grid-cols-2 gap-4 lg:pt-2 print:hidden">
          <Card className="rounded-3xl border-0 bg-forest py-0 text-white shadow-none ring-0">
            <CardHeader className="px-5 pt-6 sm:px-6">
              <CardTitle className="text-lg font-bold text-white">Privacidade em primeiro lugar</CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-6 sm:px-6">
              <p className="text-sm leading-6 text-white/80">Seus dados e resultados ficam apenas neste navegador. Eles não são enviados a servidores nem guardados para depois.</p>
            </CardContent>
          </Card>
          <Card className="rounded-3xl border-0 bg-white py-0 shadow-none ring-1 ring-forest/8">
            <CardHeader className="px-5 pt-6 sm:px-6">
              <CardTitle className="text-base font-bold text-forest">Como funciona</CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-6 sm:px-6">
              <p className="text-sm leading-6 text-muted-foreground">{tool.instructions}</p>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">Os campos e o resultado só permanecem enquanto esta página estiver aberta.</p>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
