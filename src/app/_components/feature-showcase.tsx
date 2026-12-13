"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { featureFilters, getFilterCount, quickTools, type FeatureFilterId } from "@/lib/quick-tools";
import { useRouter } from "next/navigation";

export function FeatureShowcase() {
  const [activeFilter, setActiveFilter] = useState<FeatureFilterId>("todos");
  const visibleFeatures = quickTools.
    filter((feature) => activeFilter === "todos" || feature.group === activeFilter)
    .sort((a, b) => Number(a.planned ?? false) - Number(b.planned ?? false));;

  const router = useRouter()

  return (
    <section
      aria-labelledby="feature-showcase-heading"
      className="bg-paper py-14 md:py-20"
      id="ferramentas"
    >
      <div className="mx-auto w-[min(1160px,calc(100%-2rem))]">
        <header className="mb-7 md:mb-9">
          <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.11em] text-[#4e6659]">
            <span aria-hidden="true" className="size-2 rounded-full bg-green" />
            Uma plataforma que cresce com você
          </p>
          <h2
            className="mb-3 font-heading text-3xl font-bold leading-tight tracking-[-0.06em] text-forest sm:text-4xl"
            id="feature-showcase-heading"
          >
            Um sorteio para cada ideia.
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-[#65736a] md:text-base">
            Ferramentas independentes, conectadas por uma experiência simples.
            Escolha uma área para conhecer o que estamos planejando.
          </p>
        </header>

        <aside
          aria-label="Aviso sobre a disponibilidade dos recursos"
          className="mb-6 flex items-start gap-3 rounded-xl border border-[#dbe6d3] bg-[#f0f6e9] px-4 py-3.5 text-sm leading-6 text-[#5d705a]"
        >
          <span
            aria-hidden="true"
            className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-[#a5bd8e] text-xs font-bold text-[#537b3d]"
          >
            i
          </span>
          <p>
            <strong className="font-semibold text-[#355638]">
              Visão de produto — funcionalidades planejadas.
            </strong>{" "}
            Os recursos abaixo ainda não estão disponíveis. Esta lista apresenta
            a direção de expansão do Raffle.
          </p>
        </aside>

        <Tabs
          className="w-full"
          onValueChange={(value: string) =>
            setActiveFilter(value as FeatureFilterId)
          }
          value={activeFilter}
        >
          <TabsList
            aria-label="Filtrar funcionalidades planejadas por categoria"
            className="mb-5 flex h-auto w-full flex-wrap justify-start gap-1.5 rounded-2xl bg-[#eef2e9] p-1.5 group-data-horizontal/tabs:h-auto"
          >
            {featureFilters.map((filter) => (
              <TabsTrigger
                className="h-auto min-h-9 flex-none gap-1.5 px-3 text-xs data-active:bg-forest data-active:text-white"
                key={filter.id}
                value={filter.id}
              >
                {filter.label}
                <span
                  aria-label={`${getFilterCount(filter.id)} funcionalidades`}
                  className="text-[10px] font-semibold text-[#82a76b] group-data-[variant=default]/tabs-list:data-active:text-green"
                >
                  {getFilterCount(filter.id)}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <p aria-atomic="true" aria-live="polite" className="sr-only" role="status">
          {visibleFeatures.length}{" "}
          {visibleFeatures.length === 1
            ? "funcionalidade planejada"
            : "funcionalidades planejadas"}{" "}
          exibidas.
        </p>
        <ul
          aria-label="Lista de funcionalidades planejadas"
          aria-live="polite"
          aria-relevant="additions removals"
          className="grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleFeatures.map((feature, i) => {
            return (
              <li key={feature.slug}>
                <Card
                  onClick={() => {
                    if (!feature.planned) {
                      router.push(`/ferramentas/${feature.slug}`);
                    }
                  }}
                  aria-describedby={`feature-description-${feature.slug}`}
                  aria-labelledby={`feature-title-${feature.slug}`}
                  className={` relative overflow-visible h-full min-h-44 rounded-2xl border border-[#e8ece5] bg-white py-4 shadow-sm ring-0 transition duration-200 hover:-translate-y-0.5 hover:border-[#d4dfce] hover:shadow-lg  ${!feature.planned ? "bg-green-soft/50 cursor-pointer" : ""}`}
                >
                  <Badge variant="outline" className={`${!feature.planned ? "bg-green " : "bg-muted"} absolute -top-2 right-5`}>
                    {!feature.planned ? "Disponível" : "Planejado"}
                  </Badge>
                  <CardHeader className="gap-3 px-4 ">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span
                          aria-label={`Funcionalidade ${i + 1}`}
                          className="grid size-9 place-items-center rounded-xl bg-[#eaf2e2] font-heading text-xs font-bold text-[#44653a]"
                        >
                          {i + 1}
                        </span>
                        <div className="">
                          <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#869183]">
                            {feature.category}
                          </span>
                          <CardTitle
                            className="text-base font-bold leading-snug tracking-[-0.035em] text-forest"
                            id={`feature-title-${feature.slug}`}
                          >
                            {feature.title}
                          </CardTitle>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="px-4 text-sm leading-6 text-[#758078]">
                    <p id={`feature-description-${feature.slug}`}>
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  );
}
