import { motion } from "motion/react";

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  ctaLabel?: string;
  image?: string;
};

export function PageHero({ eyebrow, title, lead, ctaLabel, image }: Props) {
  return (
    <section className="relative overflow-hidden pb-24 pt-44 grain">
      {image && (
        <div className="absolute inset-0">
          <img src={image} alt="" aria-hidden className="size-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/80 to-background" />
        </div>
      )}
      <div className="pointer-events-none absolute -left-40 top-0 size-[34rem] rounded-full bg-[var(--primary)]/25 blur-[150px] animate-float-slow" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-[30rem] rounded-full bg-[var(--gold)]/20 blur-[150px] animate-float-slow [animation-delay:-6s]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]"
        >
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.9 }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground"
        >
          {lead}
        </motion.p>
        {ctaLabel && (
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            href="https://wa.me/5516997741402"
            className="mt-10 inline-block rounded-full bg-[var(--lime)] px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
          >
            {ctaLabel}
          </motion.a>
        )}
      </div>
    </section>
  );
}
