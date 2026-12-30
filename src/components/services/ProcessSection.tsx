import { motion } from "framer-motion";
import { Eye, MessageCircleHeart, ThumbsUp } from "lucide-react";
import { process, startingPoints } from "../../data/services";
import { useReducedMotionPreference } from "../../hooks/useReducedMotionPreference";

const promises = [
  { icon: Eye, label: "You see progress at every step" },
  { icon: MessageCircleHeart, label: "Regular updates, quick replies" },
  { icon: ThumbsUp, label: "Nothing goes live without your OK" },
];

export function ProcessSection() {
  const reduced = useReducedMotionPreference();

  return (
    <section id="process" aria-labelledby="process-title" className="relative scroll-mt-20 overflow-hidden bg-secondary py-9 sm:py-11">
      <div aria-hidden className="pointer-events-none absolute -bottom-28 left-[34%] z-0 size-72 rounded-full border border-accent/20" />
      <div aria-hidden className="pointer-events-none absolute -bottom-20 left-[39%] z-0 size-56 rounded-full bg-tertiary/15" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="mb-2 flex items-center gap-2 text-[9px] font-semibold tracking-[0.22em] text-accent-strong uppercase">
              <span className="h-px w-6 bg-accent" />
              How it works
            </p>
            <h2 id="process-title" className="font-display text-3xl leading-[1.05] tracking-tight text-text-primary sm:text-4xl">
              Your vision, <em className="font-normal text-dark-primary">built with you.</em>
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-text-secondary sm:text-[13px]">
              However clear your idea is, we start from there, and you’re part of every decision until it’s exactly what you wanted.
            </p>
          </div>
        </div>

        {/* Where you're starting from */}
        <p className="mb-2.5 text-[9px] font-semibold tracking-[0.22em] text-accent-strong uppercase">Start wherever you are</p>
        <div className="grid gap-2.5 md:grid-cols-3">
          {startingPoints.map(({ icon: Icon, title, description }, index) => (
            <motion.article
              key={title}
              initial={reduced ? false : { y: 8, opacity: 0.85 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: reduced ? 0 : index * 0.05 }}
              whileHover={reduced ? undefined : { y: -2 }}
              className="flex items-start gap-3 rounded-xl border border-border/75 bg-surface/90 p-3.5 transition-colors hover:border-accent/60 hover:bg-surface"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-tertiary text-on-dark">
                <Icon aria-hidden="true" size={17} strokeWidth={1.7} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[18px] leading-[1.1] text-dark-primary">{title}</h3>
                <p className="mt-1 text-[10.5px] leading-[1.6] text-text-secondary">{description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Step by step */}
        <div className="relative mt-5 overflow-hidden rounded-[24px] bg-linear-to-br from-dark-primary via-dark-primary to-dark-secondary p-5 text-on-dark shadow-lg shadow-dark-secondary/20 sm:p-6 lg:p-7">
          <div aria-hidden className="pointer-events-none absolute -right-14 -top-20 z-0 size-64 rounded-full border border-on-dark/10" />
          <div aria-hidden className="pointer-events-none absolute -right-7 -top-9 z-0 size-44 rounded-full border border-on-dark/10" />

          <p className="relative z-10 mb-5 text-[9px] font-semibold tracking-[0.22em] text-on-dark-muted uppercase">
            Step by step
          </p>

          <ol className="relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-7 lg:gap-2">
            {/* Connecting line on wide screens */}
            <span aria-hidden className="pointer-events-none absolute left-[7%] right-[7%] top-[18px] hidden border-t border-dashed border-on-dark/25 lg:block" />
            {process.map(({ icon: Icon, title, description }, index) => (
              <motion.li
                key={title}
                initial={reduced ? false : { y: 8, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: reduced ? 0 : index * 0.06 }}
                className="relative flex items-start gap-3 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
              >
                <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-dark-primary text-on-dark ring-1 ring-on-dark/30">
                  <Icon aria-hidden="true" size={16} strokeWidth={1.7} />
                  <span className="absolute -right-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-primary text-[8px] font-bold text-dark-primary">
                    {index + 1}
                  </span>
                </span>
                <div className="min-w-0 lg:mt-3">
                  <h3 className="font-display text-[17px] leading-[1.1]">{title}</h3>
                  <p className="mt-1 text-[10px] leading-[1.55] text-on-dark-muted">{description}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          <ul className="relative z-10 mt-6 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-on-dark/15 pt-4">
            {promises.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-[10.5px] text-on-dark">
                <Icon aria-hidden="true" size={14} strokeWidth={1.7} className="text-on-dark-muted" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
