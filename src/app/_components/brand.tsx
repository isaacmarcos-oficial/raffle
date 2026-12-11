import type { SVGProps } from "react";

type TicketMarkProps = SVGProps<SVGSVGElement>;

export function TicketMark({ className, ...props }: TicketMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 32 32"
      {...props}
    >
      <path
        d="M5 9.5A2.5 2.5 0 0 0 7.5 7h17A2.5 2.5 0 0 0 27 9.5v3a3.5 3.5 0 0 0 0 7v3A2.5 2.5 0 0 0 24.5 25h-17A2.5 2.5 0 0 0 5 22.5v-3a3.5 3.5 0 0 0 0-7v-3Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M13 11v2m0 3v2m0 3v1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      aria-label="Raffle — início"
      className={`inline-flex shrink-0 items-center gap-2.5 font-heading text-[22px] font-extrabold tracking-[-0.075em] ${inverse ? "text-white" : "text-forest"}`}
      href="#inicio"
    >
      <span
        className={`grid size-8.5 place-items-center rounded-xl ${inverse ? "bg-forest/80 text-green" : "bg-forest text-green"}`}
      >
        <TicketMark className="size-5.5" />
      </span>
      <span>
        raffle<span className="text-green">.</span>
      </span>
    </a>
  );
}
