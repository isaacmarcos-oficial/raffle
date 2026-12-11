import { CampaignShowcase } from "./_components/campaign-showcase";
import { FeatureShowcase } from "./_components/feature-showcase";
import { HeroSection, TrustStrip } from "./_components/hero-section";
import { OrganizerSection } from "./_components/organizer-section";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        <HeroSection />
        <TrustStrip />
        <FeatureShowcase />
        <CampaignShowcase />
        <OrganizerSection />
        <section
          aria-labelledby="closing-title"
          className="mx-auto max-w-7xl px-6 py-16 text-center sm:px-8 sm:py-20 lg:px-10"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl bg-green-soft text-forest"
          >
            <span className="text-2xl" aria-hidden="true">✦</span>
          </div>
          <h2
            className="font-heading text-3xl font-extrabold tracking-[-0.06em] text-forest sm:text-4xl"
            id="closing-title"
          >
            Uma ideia boa merece uma chance.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Descubra o que está acontecendo ou comece a organizar sua própria campanha.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-background transition hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              href="#campanhas"
            >
              Explorar campanhas <span aria-hidden="true">↗</span>
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold text-forest transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              href="/dashboard/create"
            >
              Criar campanha
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}