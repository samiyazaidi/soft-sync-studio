import { Plus } from "lucide-react";
import { portfolio } from "../../data/portfolio";
import { faqs } from "../../data/services";

const promises = ["Custom design", "Built for phones", "SEO included", "You own everything"];

/** About the studio, beside short answers to common questions. */
export function WhatIDoSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-20 overflow-hidden bg-primary py-8 sm:py-10">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-28 hidden size-80 rounded-full bg-tertiary/55 blur-[1px] lg:block" />
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-14 size-56 rounded-full border border-accent/25" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-[1.13fr_.87fr] lg:items-stretch lg:gap-7 lg:px-10">
        <div className="min-w-0 py-1">
          <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold tracking-[0.22em] text-accent-strong uppercase">
            <span className="h-px w-6 bg-accent" />
            Good questions
          </p>
          <h2 id="faq-title" className="font-display text-3xl leading-[1.05] tracking-tight text-text-primary sm:text-4xl">
            Before you <em className="font-normal text-dark-primary">ask…</em>
          </h2>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-xl border border-border/75 bg-surface/90 px-3.5 py-3 transition-colors hover:border-accent/60 open:border-accent/60 open:bg-surface"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[12px] font-semibold text-dark-primary focus-visible:outline-accent-strong [&::-webkit-details-marker]:hidden">
                  {question}
                  <Plus
                    aria-hidden="true"
                    size={14}
                    strokeWidth={2}
                    className="shrink-0 text-accent transition-transform group-open:rotate-45"
                  />
                </summary>
                <p className="mt-2 text-[10.5px] leading-[1.65] text-text-secondary">{answer}</p>
              </details>
            ))}
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-border/80 pt-3.5">
            {promises.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[10px] text-text-secondary">
                <span aria-hidden className="size-1.5 rounded-full bg-accent-strong" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside
          id="about"
          className="relative isolate flex min-h-[260px] scroll-mt-28 flex-col justify-center overflow-hidden rounded-[26px] bg-linear-to-br from-dark-primary via-dark-primary to-dark-secondary p-6 text-on-dark shadow-lg shadow-dark-secondary/20 sm:p-7 lg:min-h-full lg:p-8"
        >
          <div aria-hidden className="pointer-events-none absolute -right-10 -top-14 z-0 size-60 rounded-full border border-on-dark/15" />
          <div aria-hidden className="pointer-events-none absolute -right-2 -top-5 z-0 size-40 rounded-full border border-on-dark/10" />
          <svg aria-hidden viewBox="0 0 420 220" className="pointer-events-none absolute -right-5 bottom-0 z-0 h-40 w-[85%] opacity-70">
            <path d="M-10 175 C82 205 100 115 174 139 S268 203 338 127 S404 77 446 90" fill="none" stroke="var(--color-accent-soft)" strokeWidth="1.1" />
            <path d="M208 218 C255 169 276 170 313 185 S375 204 434 154" fill="none" stroke="var(--color-on-dark)" strokeWidth=".8" opacity=".5" />
            <g fill="var(--color-accent-soft)" opacity=".7">
              <ellipse cx="348" cy="128" rx="5" ry="11" transform="rotate(-28 348 128)" />
              <ellipse cx="370" cy="146" rx="4" ry="10" transform="rotate(32 370 146)" />
              <ellipse cx="388" cy="116" rx="4" ry="9" transform="rotate(-22 388 116)" />
              <ellipse cx="400" cy="148" rx="5" ry="11" transform="rotate(35 400 148)" />
            </g>
          </svg>
          <div className="relative z-10">
            <p className="mb-3 text-[9px] font-semibold tracking-[0.22em] text-on-dark-muted uppercase">
              About {portfolio.name}
            </p>
            <h2 className="max-w-lg font-display text-3xl leading-[1.02] tracking-tight sm:text-4xl">More Than Just Code</h2>
            <p className="mt-4 max-w-xl text-xs leading-[1.85] text-on-dark-muted sm:text-[13px]">{portfolio.about}</p>
            <a
              href="#contact"
              className="mt-5 inline-flex min-h-10 w-fit items-center gap-3 rounded-full bg-tertiary px-4 py-2 text-[11px] font-semibold text-on-dark transition hover:bg-accent-strong focus-visible:outline-on-dark"
            >
              Start your project <span aria-hidden>↗</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
