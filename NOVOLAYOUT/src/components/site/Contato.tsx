import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Reveal } from "./Reveal";

function MagneticCta() {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href="https://wa.me/5516997741402"
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 220, damping: 16 }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setPos({
          x: (e.clientX - (r.left + r.width / 2)) * 0.25,
          y: (e.clientY - (r.top + r.height / 2)) * 0.35,
        });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      className="inline-flex items-center gap-3 rounded-full bg-[var(--lime)] px-10 py-5 text-base font-semibold text-primary-foreground"
    >
      Falar no WhatsApp
      <span className="text-xl">→</span>
    </motion.a>
  );
}

export function Contato() {
  return (
    <section id="contato" className="relative overflow-hidden px-6 py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--primary)]/20 blur-[160px]" />
      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            Vamos planejar sua
            <br />
            <span className="shimmer-text">próxima operação?</span>
          </h2>
          <p className="mx-auto mt-8 max-w-lg text-muted-foreground">
            Apresente sua necessidade e receba uma leitura técnica inicial da viabilidade da
            operação.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-12">
          <MagneticCta />
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-border bg-border/60 text-left md:grid-cols-3">
            {[
              { l: "WhatsApp", v: "+55 16 99774-1402" },
              { l: "E-mail", v: "jdservicosveterinarios@gmail.com" },
              { l: "Responsável técnica", v: "Dra. Daniele Sleutjes Casale — CRMV/SP 32.582" },
            ].map((c) => (
              <div key={c.l} className="bg-background p-8">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--gold)]">
                  {c.l}
                </div>
                <div className="mt-3 text-sm text-foreground">{c.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
