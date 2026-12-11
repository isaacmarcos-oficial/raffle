import { TicketMark } from "./brand";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-10 lg:py-24"
      id="inicio"
    >
      <div className="relative z-10 max-w-2xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-sm font-medium text-forest shadow-sm">
          <span aria-hidden="true" className="size-2 rounded-full bg-green" />
          Um hub para todo tipo de sorteio
        </div>

        <h1
          className="max-w-[13ch] font-heading text-5xl font-extrabold leading-[1.04] tracking-[-0.065em] text-foreground sm:text-6xl lg:text-7xl"
          id="hero-title"
        >
          Sorteios do seu jeito, <span className="rounded-md px-1.5 text-green">num só lugar.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
          De rifas e números a listas, redes sociais e brincadeiras em grupo: o
          Raffle está crescendo para reunir ferramentas de sorteio em uma
          experiência só.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-green px-5 py-3 text-sm font-semibold text-forest shadow-sm transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
            href="#ferramentas"
          >
            Conhecer ferramentas <span aria-hidden="true">↗</span>
          </a>
          <a
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            href="#campanhas"
          >
            Ver exemplos de campanhas
          </a>
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
          <span className="grid size-5 place-items-center rounded-full bg-green-soft text-xs font-bold text-forest" aria-hidden="true">
            ✓
          </span>
          Uma plataforma modular, em expansão
        </div>
      </div>

      <div
        aria-label="Prévia ilustrativa de uma campanha no Raffle"
        className="relative mx-auto w-full max-w-xl px-3 py-8 sm:px-8 sm:py-12"
        role="img"
      >
        <div aria-hidden="true" className="absolute inset-x-8 inset-y-8 rounded-full bg-green-soft/70 blur-3xl sm:inset-x-16" />
        <div aria-hidden="true" className="absolute left-[13%] top-[13%] size-3 rotate-12 rounded-sm bg-orange/80" />
        <div aria-hidden="true" className="absolute right-[13%] top-[22%] size-2 rounded-full bg-purple/70" />
        <div aria-hidden="true" className="absolute bottom-[16%] right-[12%] size-3 rotate-45 rounded-sm bg-sky/70" />

        <article className="relative mx-auto max-w-md overflow-hidden rounded-[1.75rem] border border-border/80 bg-background p-4 shadow-[0_28px_80px_-32px_rgba(35,55,39,0.3)] sm:p-5">
          <div className="flex items-center justify-between gap-4 px-1 pb-4">
            <div className="inline-flex items-center gap-2 text-[0.68rem] font-bold tracking-[0.14em] text-muted-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-green" />
              PRÉVIA DE CAMPANHA
            </div>
            <span aria-hidden="true" className="text-xl leading-none text-muted-foreground">···</span>
          </div>

          <div className="relative isolate flex min-h-52 items-center justify-center overflow-hidden rounded-2xl bg-green-soft px-5 py-8 sm:min-h-60">
            <div aria-hidden="true" className="absolute -right-10 -top-14 size-52 rounded-full border border-forest/10" />
            <div aria-hidden="true" className="absolute -left-12 -bottom-24 size-64 rounded-full border border-forest/10" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background/50 blur-2xl" />

            <div className="relative z-10 flex w-full max-w-68 items-center gap-3 rounded-2xl border border-border/70 bg-background p-3 shadow-lg sm:gap-4 sm:p-4">
              <div className="grid size-14 shrink-0 place-items-center rounded-xl bg-forest text-green sm:size-16">
                <TicketMark className="size-9" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-2 h-2 w-14 rounded-full bg-green/30" />
                <div className="font-heading text-base font-bold tracking-tight text-forest sm:text-lg">Seu próximo prêmio</div>
                <div className="mt-1 text-xs text-muted-foreground">Uma surpresa especial</div>
              </div>
              <svg aria-hidden="true" className="size-12 shrink-0 text-orange sm:size-14" fill="none" viewBox="0 0 64 64">
                <path d="M13 26h38v29H13z" fill="currentColor" opacity=".9" />
                <path d="M9 20h46v10H9z" fill="currentColor" />
                <path d="M28 20h8v35h-8z" fill="var(--background)" opacity=".95" />
                <path d="M32 20c-12 0-17-3-17-8 0-4 3-6 7-6 6 0 10 8 10 14Zm0 0c12 0 17-3 17-8 0-4-3-6-7-6-6 0-10 8-10 14Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
                <path d="M32 20v35" stroke="var(--background)" strokeWidth="5" />
              </svg>
            </div>

            <span aria-hidden="true" className="absolute right-[17%] top-[17%] text-xl text-orange">✦</span>
            <span aria-hidden="true" className="absolute bottom-[17%] left-[15%] text-lg text-primary">✳</span>
          </div>

          <div className="flex items-start justify-between gap-4 px-1 pb-4 pt-5">
            <div>
              <span className="text-[0.62rem] font-bold tracking-[0.15em] text-muted-foreground">EXEMPLO ILUSTRATIVO</span>
              <h2 className="mt-1 font-heading text-lg font-bold tracking-tight text-forest sm:text-xl">Uma campanha feita por você</h2>
            </div>
            <span aria-hidden="true" className="mt-2 grid size-8 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">↗</span>
          </div>

          <div className="h-px bg-border" />
          <div className="flex items-center justify-between gap-3 px-1 pt-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-green-soft font-heading text-[0.65rem] font-bold text-forest">R</span>
              Seu projeto, suas regras
            </span>
            <span className="rounded-full bg-accent px-2.5 py-1 font-medium text-accent-foreground">Prévia</span>
          </div>
        </article>

        <div className="absolute left-0 top-[15%] inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-3 text-xs font-semibold text-forest shadow-lg sm:left-1">
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-lg bg-orange/15 text-orange">✦</span>
          Crie do seu jeito
        </div>
        <div className="absolute bottom-[12%] right-0 inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-3 text-xs font-semibold text-forest shadow-lg sm:right-1">
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-lg bg-green-soft text-forest">✓</span>
          Detalhes sempre à vista
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = ["Sorteios e listas", "Redes e campanhas", "Jogos para reunir pessoas"];

  return (
    <section aria-label="Áreas da plataforma Raffle" className="border-y border-forest bg-forest">
      <div className="mx-auto grid max-w-7xl divide-y divide-forest/20 px-6 text-background sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
        {items.map((item, index) => (
          <div className="flex items-center gap-3 py-5 sm:justify-center sm:py-6" key={item}>
            <span className="font-heading text-xs font-bold tracking-[0.12em] text-green">0{index + 1}</span>
            <span className="text-sm font-medium text-background">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
