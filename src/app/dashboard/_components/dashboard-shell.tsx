import type { ReactNode } from "react";
import { Brand } from "@/app/_components/brand";
import { DashboardNavigation, DashboardPage } from "./dashboard-navigation";

type DashboardShellProps = {
  activePage: DashboardPage;
  children: ReactNode;
};

export function DashboardShell({ activePage, children }: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-[#f1f4ef] text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-forest/10 bg-paper px-5 py-6 lg:flex">
        <div className="mb-8 px-2">
          <Brand />
          <p className="ml-11.5 mt-1 text-[9px] font-extrabold uppercase tracking-[0.19em] text-forest/45">Painel do organizador</p>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <DashboardNavigation activePage={activePage} />
        </div>
        <div className="mt-5 rounded-2xl bg-green-soft/75 p-4">
          <p className="text-xs font-bold text-forest">Raffle está crescendo</p>
          <p className="mt-1 text-xs leading-5 text-forest/65">Novos módulos de gestão serão liberados em breve.</p>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-72">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-forest/10 bg-paper/95 px-5 py-3 backdrop-blur sm:px-8 lg:hidden">
          <Brand />
          <details className="relative">
            <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-full border border-forest/15 bg-white px-4 text-sm font-bold text-forest outline-none hover:bg-green-soft focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
              <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.8"><path d="M3 5h14M3 10h14M3 15h14" strokeLinecap="round" /></svg>
              Menu
            </summary>
            <div className="absolute right-0 top-[calc(100%+0.65rem)] max-h-[75vh] w-[min(20rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-forest/10 bg-paper p-4 shadow-xl">
              <DashboardNavigation activePage={activePage} />
            </div>
          </details>
        </header>

        <main id="inicio" className="mx-auto w-full max-w-7xl px-5 py-7 sm:px-8 sm:py-10 xl:px-12">
          {children}
        </main>
      </div>
    </div>
  );
}
