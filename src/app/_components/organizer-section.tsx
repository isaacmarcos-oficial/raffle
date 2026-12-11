import { Brand } from "./brand";

const organizerSteps = [
  {
    number: "01",
    title: "Conte sua ideia",
    description: "Dê um nome e explique o propósito da campanha.",
    status: "Concluído",
    complete: true,
  },
  {
    number: "02",
    title: "Defina os detalhes",
    description:
      "Inclua informações e regras para as pessoas consultarem.",
    status: "Concluído",
    complete: true,
  },
  {
    number: "03",
    title: "Compartilhe com clareza",
    description:
      "Revise sua página antes de convidar participantes.",
    status: "Em andamento",
    complete: false,
  },
] as const;

export function OrganizerSection() {
  return (
    <section
      aria-labelledby="organizer-section-heading"
      className="bg-background py-16 sm:py-20 lg:py-24"
      id="como-funciona"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="max-w-xl">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-muted-foreground">
            <span aria-hidden="true" className="size-2 rounded-full bg-green" />
            Para quem tem uma ideia
          </p>
          <h2
            className="font-heading text-4xl font-extrabold leading-[1.08] tracking-[-0.06em] text-foreground sm:text-5xl"
            id="organizer-section-heading"
          >
            Seu projeto merece um bom começo.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Organize sua campanha num lugar só. Explique a ideia, apresente as
            regras e acompanhe cada etapa com mais clareza.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-background shadow-sm transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              href="/dashboard/create"
            >
              Criar uma campanha <span aria-hidden="true">↗</span>
            </a>
            <p className="text-sm leading-6 text-muted-foreground">
              Configure com calma. Publique quando estiver pronto.
            </p>
          </div>
        </div>

        <article
          aria-labelledby="organizer-steps-title"
          className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-border bg-background p-5 shadow-[0_24px_70px_-36px_rgba(35,55,39,0.35)] sm:p-7"
        >
          <div aria-hidden="true" className="absolute -right-16 -top-20 size-56 rounded-full bg-green-soft/70 blur-3xl" />
          <div className="relative">
            <header className="flex items-center justify-between gap-4 border-b border-border pb-5">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-forest font-heading text-lg font-extrabold tracking-[-0.08em] text-green">
                  R.
                </span>
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    DO RASCUNHO AO LANÇAMENTO
                  </p>
                  <h3
                    className="mt-1 font-heading text-lg font-bold tracking-[-0.04em] text-foreground"
                    id="organizer-steps-title"
                  >
                    Sua campanha, etapa por etapa
                  </h3>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-green-soft px-3 py-1.5 text-xs font-semibold text-forest">
                Em preparo
              </span>
            </header>

            <div className="relative mt-3">
              <span aria-hidden="true" className="absolute bottom-8 left-[1.125rem] top-8 border-l-2 border-dashed border-border" />
              <ol aria-label="Etapas para organizar uma campanha" className="list-none p-0">
                {organizerSteps.map((step) => (
                  <li className="relative flex gap-4 py-4" key={step.number}>
                    <span
                      aria-label={step.status}
                      className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full font-heading text-xs font-bold ${step.complete ? "bg-green text-forest" : "border-2 border-green bg-background text-forest"}`}
                    >
                      {step.complete ? "✓" : step.number}
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <h4 className="font-heading text-sm font-bold tracking-[-0.02em] text-foreground sm:text-base">
                          {step.title}
                        </h4>
                        <span className="text-[0.65rem] font-semibold text-muted-foreground">
                          {step.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-1 border-t border-border pt-4">
              <div className="mb-3 flex items-center justify-between text-xs font-medium text-muted-foreground">
                <span>Progresso da campanha</span>
                <span className="font-semibold text-forest">2 de 3 etapas</span>
              </div>
              <div
                aria-label="Progresso: duas de três etapas"
                aria-valuemax={3}
                aria-valuemin={0}
                aria-valuenow={2}
                className="h-2 overflow-hidden rounded-full bg-green-soft"
                role="progressbar"
              >
                <div className="h-full w-2/3 rounded-full bg-green" />
              </div>
              <p className="mt-4 text-center font-heading text-sm font-semibold text-forest">
                Seu ritmo, sua campanha
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
