import { SiteFooter } from "../_components/site-footer";
import { SiteHeader } from "../_components/site-header";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SiteHeader context="participant" />
      <main id="conteudo">
        <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
          <div className="mx-auto grid max-w-4xl gap-8">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <a href="/" className="text-xs font-semibold text-forest/55 hover:text-forest">Início</a>
                <span aria-hidden="true" className="text-xs text-forest/35">/</span>
                <span className="text-xs font-semibold text-forest">Meus títulos</span>
              </div>
              <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-green-soft px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-forest"><span className="size-1.5 rounded-full bg-forest" aria-hidden="true" />Área do participante</p>
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-forest sm:text-4xl">Meus títulos</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">Consulte os títulos associados às suas participações em rifas e campanhas.</p>
            </div>

            <section aria-labelledby="empty-titles-heading" className="overflow-hidden rounded-[2rem] border border-forest/8 bg-white shadow-sm shadow-forest/5">
              <div className="grid min-h-104 place-items-center px-5 py-12 sm:px-10">
                <div className="grid max-w-lg justify-items-center text-center">
                  <div className="relative grid size-24 place-items-center rounded-[2rem] bg-green-soft text-forest">
                    <svg aria-hidden="true" className="size-12" fill="none" viewBox="0 0 48 48" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 15a4 4 0 0 0 4-4h24a4 4 0 0 0 4 4v4a5 5 0 0 0 0 10v4a4 4 0 0 0-4 4H12a4 4 0 0 0-4-4v-4a5 5 0 0 0 0-10v-4Z" />
                      <path d="M21 17v3m0 4v3m0 4v2" />
                    </svg>
                  </div>
                  <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.17em] text-forest/50">Sua lista de participações</p>
                  <h2 id="empty-titles-heading" className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">Nenhum título por aqui ainda</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">Quando sua participação estiver vinculada à sua conta, os títulos aparecerão aqui. Esta prévia ainda não consulta compras ou campanhas.</p>
                  <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <a href="/#campanhas" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-5 text-sm font-bold text-white transition hover:bg-forest-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Explorar campanhas <span aria-hidden="true">↗</span></a>
                    <a href="/" className="inline-flex min-h-12 items-center justify-center rounded-full border border-forest/15 bg-white px-5 text-sm font-bold text-forest transition hover:bg-green-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Voltar ao site</a>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1 border-t border-forest/8 bg-paper/80 px-5 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-left">
                <p className="text-xs font-semibold text-forest">A área ainda não está conectada aos dados de participação.</p>
                <a href="/#campanhas" className="text-xs font-bold text-forest underline decoration-forest/25 underline-offset-4 hover:decoration-forest">Encontrar uma campanha</a>
              </div>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter context="participant" />
    </>
  );
}
