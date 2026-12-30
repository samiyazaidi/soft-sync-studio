import { Plus, ReceiptText } from "lucide-react";
import { serviceExtras, services } from "../../data/services";
import { Button, CallButton } from "../ui/Button";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative scroll-mt-20 overflow-hidden bg-primary py-9 sm:py-11"
    >
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-28 hidden size-80 rounded-full bg-tertiary/55 blur-[1px] lg:block" />
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-14 size-56 rounded-full border border-accent/25" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full border border-accent/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold tracking-[0.22em] text-accent-strong uppercase">
              <span className="h-px w-6 bg-accent" />
              Our services
            </p>
            <h2
              id="services-title"
              className="font-display text-3xl leading-[1.05] tracking-tight text-text-primary sm:text-4xl"
            >
              Everything you need to{" "}
              <em className="font-normal text-dark-primary">get online</em> and grow.
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-text-secondary sm:text-[13px]">
              From a simple website for your shop to a full mobile app, we design, build, launch and look after it, so you can
              focus on running your business.
            </p>
          </div>

          <div className="relative inline-flex items-center gap-3 pb-1">
            <svg aria-hidden viewBox="0 0 68 18" className="h-5 w-16 shrink-0 text-accent-strong">
              <path d="M1 14 C16 1 30 19 45 8 S60 3 67 6" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
              <circle cx="45" cy="8" r="2.4" fill="currentColor" />
            </svg>
            <p className="font-display text-lg italic leading-none text-dark-primary sm:text-xl">
              Built to work. Built to last.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-border/75 bg-surface/70 p-4 sm:p-5">
          <p className="mb-3 text-[9px] font-semibold tracking-[0.22em] text-accent-strong uppercase">
            Add to any project
          </p>
          <ul className="flex flex-wrap gap-2">
            {serviceExtras.map((extra) => (
              <li
                key={extra}
                className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-primary px-3 py-1.5 text-[10.5px] text-text-primary"
              >
                <Plus aria-hidden="true" size={11} strokeWidth={2.2} className="text-accent" />
                {extra}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative isolate mt-4 grid items-center gap-5 overflow-hidden rounded-[24px] bg-linear-to-br from-dark-primary via-dark-primary to-dark-secondary p-5 text-on-dark shadow-lg shadow-dark-secondary/20 sm:p-6 md:grid-cols-[auto_1fr_auto] lg:p-7">
          <div aria-hidden className="pointer-events-none absolute -right-14 -top-20 -z-10 size-64 rounded-full border border-on-dark/10" />
          <div aria-hidden className="pointer-events-none absolute -right-7 -top-9 -z-10 size-44 rounded-full border border-on-dark/10" />
          <span className="flex size-12 items-center justify-center rounded-2xl bg-on-dark/10 ring-1 ring-on-dark/20">
            <ReceiptText aria-hidden="true" size={22} strokeWidth={1.5} />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-2xl leading-[1.05] sm:text-[28px]">
              Every project is quoted on what it actually needs.
            </h3>
            <p className="mt-2 max-w-2xl text-[11px] leading-[1.75] text-on-dark-muted sm:text-xs">
              No one-size-fits-all packages. After a short, free conversation you get a clear, itemised quote: pick what you
              want and see exactly what you pay for. Domain and hosting are always listed separately and stay in your name.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 md:flex-col md:items-stretch">
            <Button href="#contact" light>
              Get a free quote
            </Button>
            <CallButton light />
          </div>
        </div>
      </div>
    </section>
  );
}
