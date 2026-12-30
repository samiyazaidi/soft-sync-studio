import { motion } from "framer-motion";
import type { Service } from "../../data/services";
import { useReducedMotionPreference } from "../../hooks/useReducedMotionPreference";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  const reduced = useReducedMotionPreference();
  const dark = Boolean(service.featured);

  return (
    <motion.article
      initial={reduced ? false : { y: 8, opacity: 0.85 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, delay: reduced ? 0 : (index % 4) * 0.035 }}
      whileHover={reduced ? undefined : { y: -2 }}
      className={`relative min-w-0 rounded-xl border p-3 transition-colors sm:p-3.5 ${
        dark
          ? "border-dark-secondary bg-linear-to-br from-dark-primary to-dark-secondary text-on-dark shadow-md shadow-dark-secondary/20"
          : "border-border/75 bg-surface/90 hover:border-accent/60 hover:bg-surface"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
            dark ? "bg-on-dark/10 text-on-dark ring-1 ring-on-dark/20" : "bg-tertiary text-on-dark"
          }`}
        >
          <Icon aria-hidden="true" size={16} strokeWidth={1.7} />
        </span>
        <h3
          className={`font-display text-[16px] leading-[1.1] sm:text-[17px] ${dark ? "text-on-dark" : "text-dark-primary"}`}
        >
          {service.title}
        </h3>
        {dark && (
          <span className="ml-auto shrink-0 self-start rounded-full bg-primary px-2 py-0.5 text-[8px] font-bold tracking-[0.14em] text-dark-primary uppercase">
            Popular
          </span>
        )}
      </div>
      <p className={`mt-2 text-[10.5px] leading-[1.6] ${dark ? "text-on-dark-muted" : "text-text-secondary"}`}>
        {service.description}
      </p>
    </motion.article>
  );
}
