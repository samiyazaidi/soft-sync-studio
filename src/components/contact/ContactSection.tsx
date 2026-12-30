import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { emailAddress, emailHref, phoneHref } from "../../data/links";
import { ContactForm } from "./ContactForm";

const nextSteps = [
  "We reply within one working day.",
  "A short, free call to understand what you need.",
  "You get a clear, itemised quote. No obligation.",
];

const directClass =
  "group flex min-h-[64px] items-center gap-3.5 rounded-2xl border border-border/75 bg-surface/90 px-4 py-3 transition-colors hover:border-accent/60 hover:bg-surface focus-visible:outline-accent-strong";

export function ContactSection() {
  return (
    <section className="relative isolate overflow-clip bg-secondary px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
      <div aria-hidden className="pointer-events-none absolute -bottom-28 left-[34%] z-0 size-72 rounded-full border border-accent/20" />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 left-[39%] z-0 size-56 rounded-full bg-tertiary/15" />
      <svg aria-hidden viewBox="0 0 1440 85" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-0 z-0 h-20 w-full text-accent/35">
        <path d="M0 20 C150 78 260 7 415 33 S700 92 850 37 S1190 1 1440 52" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="415" cy="33" r="3" fill="var(--color-accent-strong)" />
        <circle cx="850" cy="37" r="3" fill="var(--color-accent-strong)" />
      </svg>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-7 lg:grid-cols-[.9fr_1.1fr] lg:gap-10">
        <div className="min-w-0 py-2">
          <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold tracking-[0.22em] text-accent-strong uppercase">
            <span className="h-px w-6 bg-accent" />
            Start a project
          </p>
          <h2 className="font-display text-3xl leading-[1.03] tracking-tight text-text-primary sm:text-4xl">
            Let’s build something your <em className="font-normal text-dark-primary">customers will love.</em>
          </h2>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-text-secondary sm:text-[13px]">
            Tell us about your business and what you have in mind. Not sure what you need yet? That’s fine, we’ll figure it out together.
          </p>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            <a href={emailHref} className={directClass}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-tertiary text-on-dark">
                <Mail aria-hidden="true" size={18} strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-semibold text-dark-primary">Email us</span>
                <span className="block break-all text-[10.5px] text-text-secondary">{emailAddress}</span>
              </span>
              <ArrowUpRight aria-hidden="true" size={15} className="shrink-0 text-accent transition group-hover:text-accent-strong" />
            </a>
            <a href={phoneHref} className={directClass}>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-tertiary text-on-dark">
                <Phone aria-hidden="true" size={18} strokeWidth={1.7} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] font-semibold text-dark-primary">Call us</span>
                <span className="block text-[10.5px] text-text-secondary">Tap to call directly</span>
              </span>
              <ArrowUpRight aria-hidden="true" size={15} className="shrink-0 text-accent transition group-hover:text-accent-strong" />
            </a>
          </div>

          <div className="mt-5 border-t border-border/80 pt-4">
            <p className="mb-2.5 text-[9px] font-semibold tracking-[0.22em] text-accent-strong uppercase">What happens next</p>
            <ol className="space-y-2">
              {nextSteps.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-[11px] leading-[1.6] text-text-secondary">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-accent/60 font-display text-[11px] italic text-dark-primary">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="relative min-w-0 scroll-mt-28 overflow-clip rounded-[25px] bg-linear-to-br from-dark-primary via-dark-primary to-dark-secondary p-5 text-on-dark shadow-lg shadow-dark-secondary/20 sm:p-7"
        >
          <div aria-hidden className="pointer-events-none absolute -right-14 -top-20 z-0 size-64 rounded-full border border-on-dark/10" />
          <div aria-hidden className="pointer-events-none absolute -right-7 -top-9 z-0 size-44 rounded-full border border-on-dark/10" />
          <div className="relative z-10">
            <p className="mb-1.5 text-[9px] font-semibold tracking-[0.22em] text-on-dark-muted uppercase">Get a free quote</p>
            <h2 id="contact-title" className="font-display text-3xl leading-[1.03] sm:text-[34px]">
              Have an idea or a project?
            </h2>
            <p className="mt-2 max-w-lg text-[11px] leading-relaxed text-on-dark-muted sm:text-xs">
              Websites, apps, SEO or a refresh of what you already have. Send a few details and we’ll get back to you.
            </p>
            <ContactForm />
          </div>
        </section>
      </div>
    </section>
  );
}
