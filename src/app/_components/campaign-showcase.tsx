"use client"

import { useEffect, useRef, useState, type ChangeEvent } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  campaignFilters,
  campaigns,
  type Campaign,
  type CampaignFilterId,
} from "@/lib/quick-tools"

function CampaignIllustration({ art }: { art: Campaign["art"] }) {
  if (art === "citrus") {
    return (
      <svg aria-hidden="true" viewBox="0 0 520 280" className="h-full w-full">
        <rect width="520" height="280" rx="28" fill="#F8E8C9" />
        <circle cx="402" cy="48" r="102" fill="#F4B544" opacity=".45" />
        <path d="M0 218c88-55 160-32 244 5s172 48 276-6v63H0v-62Z" fill="#E7A54B" opacity=".32" />
        <circle cx="292" cy="154" r="82" fill="#F39A35" />
        <circle cx="292" cy="154" r="63" fill="#FFE7A8" />
        <circle cx="292" cy="154" r="50" fill="#F8B940" />
        <path d="M292 104v100m-50-50h100m-85-35 70 70m0-70-70 70" stroke="#FFF3D1" strokeWidth="5" strokeLinecap="round" opacity=".9" />
        <circle cx="124" cy="193" r="50" fill="#F57B35" />
        <circle cx="124" cy="193" r="37" fill="#FFE7A8" />
        <circle cx="124" cy="193" r="28" fill="#F6B63D" />
        <path d="M128 139c-2-27 16-46 42-47-3 24-18 41-42 47Z" fill="#527C46" />
        <path d="M387 198c14-24 35-29 59-15-17 23-37 28-59 15Z" fill="#5C8A4A" />
        <circle cx="442" cy="130" r="7" fill="#FFF7E7" />
        <circle cx="67" cy="72" r="5" fill="#E98E32" />
      </svg>
    )
  }

  if (art === "book") {
    return (
      <svg aria-hidden="true" viewBox="0 0 520 280" className="h-full w-full">
        <rect width="520" height="280" rx="28" fill="#E9E1F3" />
        <circle cx="412" cy="55" r="105" fill="#B9A0D4" opacity=".35" />
        <path d="M0 226c96-42 182-15 256 8s168 20 264-20v66H0v-54Z" fill="#C5B0D9" opacity=".55" />
        <path d="M133 89c43-19 83-15 127 8v123c-40-24-83-26-127-7V89Z" fill="#FFF9EF" />
        <path d="M387 89c-43-19-83-15-127 8v123c40-24 83-26 127-7V89Z" fill="#F8F0E5" />
        <path d="M133 89c43-19 83-15 127 8v123c-40-24-83-26-127-7V89Z" fill="none" stroke="#70548C" strokeWidth="5" strokeLinejoin="round" />
        <path d="M387 89c-43-19-83-15-127 8v123c40-24 83-26 127-7V89Z" fill="none" stroke="#70548C" strokeWidth="5" strokeLinejoin="round" />
        <path d="M260 98v122m-104-95c25-8 48-6 69 5m-69 17c25-8 48-6 69 5m-69 17c25-8 48-6 69 5m93-32c-19-7-37-6-55 2m55 15c-19-7-37-6-55 2m55 15c-19-7-37-6-55 2" stroke="#B6A1C8" strokeWidth="4" strokeLinecap="round" />
        <path d="m189 67 12-20 12 20-12 20-12-20Z" fill="#E2A849" />
        <circle cx="366" cy="66" r="8" fill="#75915D" />
        <path d="M364 65h4m-2-2v4" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 520 280" className="h-full w-full">
      <rect width="520" height="280" rx="28" fill="#E5EBD9" />
      <circle cx="111" cy="66" r="100" fill="#B6C99B" opacity=".42" />
      <path d="M0 226c77-41 151-35 232-4 88 35 187 36 288-14v72H0v-54Z" fill="#AFC496" opacity=".5" />
      <path d="M260 226v-94" stroke="#587A4B" strokeWidth="10" strokeLinecap="round" />
      <path d="M258 180c-56 1-87-24-91-66 53-5 88 17 91 66Z" fill="#78985E" />
      <path d="M263 158c4-55 37-83 88-80 0 53-31 82-88 80Z" fill="#62894E" />
      <path d="M260 198c-46-3-70-25-70-61 45 0 71 20 70 61Z" fill="#91AA6B" />
      <path d="M263 190c13-44 42-62 80-52-12 41-39 59-80 52Z" fill="#527C46" />
      <path d="M211 228h99l-13 27h-72l-14-27Z" fill="#D48352" />
      <path d="M204 224c0-5 4-9 9-9h94c5 0 9 4 9 9v9H204v-9Z" fill="#E6A06A" />
      <path d="M226 213c5-10 11-15 18-15m35 14c-3-9-9-14-16-16" stroke="#A3B97E" strokeWidth="4" strokeLinecap="round" />
      <circle cx="390" cy="85" r="7" fill="#F4C365" />
      <circle cx="416" cy="117" r="4" fill="#F4C365" />
      <path d="M370 111v15m-7-7h14" stroke="#78985E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function campaignToneClasses(tone: Campaign["tone"]) {
  switch (tone) {
    case "orange":
      return {
        surface: "bg-orange-50",
        badge: "border-orange-200 bg-orange-100 text-orange-900",
        note: "text-orange-800",
      }
    case "purple":
      return {
        surface: "bg-purple-50",
        badge: "border-purple-200 bg-purple-100 text-purple-900",
        note: "text-purple-800",
      }
    case "green":
      return {
        surface: "bg-green-50",
        badge: "border-green-200 bg-green-100 text-green-900",
        note: "text-green-900",
      }
  }
}

export function CampaignShowcase() {
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<CampaignFilterId>("todos")
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    function handleShortcut(event: WindowEventMap["keydown"]): void {
      const target = event.target
      const activeElement = document.activeElement
      const isTextEntry =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        (target instanceof HTMLElement && target.isContentEditable) ||
        activeElement instanceof HTMLInputElement ||
        activeElement instanceof HTMLTextAreaElement ||
        activeElement instanceof HTMLSelectElement ||
        (activeElement instanceof HTMLElement && activeElement.isContentEditable)

      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !isTextEntry) {
        event.preventDefault()
        searchInputRef.current?.focus()
      }
    }

    window.addEventListener("keydown", handleShortcut)
    return () => window.removeEventListener("keydown", handleShortcut)
  }, [])

  const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR")
  const visibleCampaigns = campaigns.filter((campaign) => {
    const matchesFilter = activeFilter === "todos" || campaign.type === activeFilter
    const searchableText = [
      campaign.search,
      campaign.label,
      campaign.category,
      campaign.title,
      campaign.description,
      campaign.note,
      campaign.details,
    ]
      .join(" ")
      .toLocaleLowerCase("pt-BR")

    return matchesFilter && (!normalizedQuery || searchableText.includes(normalizedQuery))
  })

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>): void {
    setQuery(event.currentTarget.value)
  }

  function clearSearchAndFilters(): void {
    setQuery("")
    setActiveFilter("todos")
  }

  function showDetails(campaign: Campaign): void {
    setSelectedCampaign(campaign)
    setDialogOpen(true)
  }

  return (
    <section id="campanhas" className="bg-background px-5 py-20 sm:px-8 sm:py-24" aria-labelledby="campaign-showcase-title">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-5 border-green/30 bg-green/10 px-3 py-1 text-forest">
            Inspiração para sua próxima campanha
          </Badge>
          <h2 id="campaign-showcase-title" className="font-heading text-3xl font-extrabold tracking-tight text-forest sm:text-4xl lg:text-5xl">
            Campanhas em destaque.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Ideias de rifas e sorteios para mostrar como uma campanha pode ganhar forma — com informações claras do primeiro olhar aos detalhes.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-4xl bg-muted/50 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground">
              <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
              <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <Input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={handleSearchChange}
              placeholder="Buscar campanhas..."
              aria-label="Buscar campanhas"
              className="h-12 rounded-full bg-background pr-16 pl-12"
            />
            <kbd aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-lg border border-border bg-muted px-2 py-1 text-xs text-muted-foreground">
              /
            </kbd>
          </div>

          <div className="flex flex-wrap items-center gap-2" aria-label="Filtrar campanhas">
            {campaignFilters.map((filter) => (
              <Button
                key={filter.id}
                type="button"
                variant={activeFilter === filter.id ? "default" : "outline"}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={activeFilter === filter.id ? "bg-forest text-white hover:bg-forest/90" : "bg-background"}
              >
                {filter.label}
                {filter.count && <span className="text-xs opacity-70">{filter.count}</span>}
              </Button>
            ))}
          </div>
        </div>

        <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-muted-foreground">
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="mt-0.5 size-5 shrink-0 text-forest">
            <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 9v4m0-6h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <span>Estas campanhas são exemplos demonstrativos. Não há rifas, sorteios, participação ou prêmios ativos nesta página.</span>
        </p>

        {visibleCampaigns.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleCampaigns.map((campaign) => {
              const tone = campaignToneClasses(campaign.tone)
              return (
                <Card key={campaign.id} className="h-full transition-transform duration-200 hover:-translate-y-1">
                  <div className={`relative aspect-[1.86/1] overflow-hidden ${tone.surface}`}>
                    <CampaignIllustration art={campaign.art} />
                    <Badge className={`absolute top-4 left-4 h-auto rounded-full px-3 py-1 ${tone.badge}`}>
                      {campaign.label}
                    </Badge>
                  </div>
                  <CardHeader className="gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{campaign.category}</p>
                    <CardTitle className="font-heading text-xl font-bold tracking-tight text-forest">{campaign.title}</CardTitle>
                    <CardDescription className="text-sm leading-6">{campaign.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className={`flex items-center gap-2 text-sm font-medium ${tone.note}`}>
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                      {campaign.note}
                    </p>
                  </CardContent>
                  <CardFooter className="mt-auto border-t border-border/70 pt-4">
                    <Button type="button" variant="outline" className="w-full rounded-full" onClick={() => showDetails(campaign)}>
                      Ver detalhes
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
                        <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Button>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-4xl border border-dashed border-border bg-muted/30 px-6 py-14 text-center">
            <p className="font-heading text-xl font-bold text-forest">Nenhuma campanha encontrada</p>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
              Não encontramos campanhas com essa busca e esses filtros. Experimente outros termos ou volte a ver todas as campanhas.
            </p>
            <Button type="button" onClick={clearSearchAndFilters} className="mt-6 rounded-full bg-forest text-white hover:bg-forest/90">
              Limpar busca e filtros
            </Button>
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent showCloseButton>
          {selectedCampaign && (
            <>
              <DialogHeader className="pr-8">
                <Badge variant="outline" className={`${campaignToneClasses(selectedCampaign.tone).badge} mb-2 w-fit rounded-full px-3 py-1`}>
                  {selectedCampaign.label}
                </Badge>
                <DialogTitle className="font-heading text-2xl font-bold text-forest">{selectedCampaign.title}</DialogTitle>
                <DialogDescription className="leading-6">{selectedCampaign.description}</DialogDescription>
              </DialogHeader>
              <p className="leading-7 text-foreground">{selectedCampaign.details}</p>
              <div className="rounded-2xl border border-green/20 bg-green/10 px-4 py-3 text-sm leading-6 text-forest">
                <strong className="font-semibold">Demonstração:</strong> este conteúdo é apenas ilustrativo. Não há oportunidade ativa, participação ou prêmio associado.
              </div>
              <DialogFooter>
                <Button type="button" onClick={() => setDialogOpen(false)} className="rounded-full bg-forest px-6 text-white hover:bg-forest/90">
                  Entendi
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
