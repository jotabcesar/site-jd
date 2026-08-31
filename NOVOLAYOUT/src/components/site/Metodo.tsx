import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

const steps = [
  {
    n: "01",
    t: "Avaliação inicial",
    d: "Análise dos animais, da propriedade, do país de destino e da viabilidade técnica da operação.",
  },
  {
    n: "02",
    t: "Estrutura e EPE",
    d: "Seleção, habilitação, regularização ou adequação da estação de pré-embarque.",
  },
  {
    n: "03",
    t: "Planejamento sanitário",
    d: "Exames, protocolos, controles, registros e toda a documentação exigida pelo destino.",
  },
  {
    n: "04",
    t: "Preparação e quarentena",
    d: "Acompanhamento técnico dos animais, da estrutura e dos procedimentos diários.",
  },
  {
    n: "05",
    t: "Logística e embarque",
    d: "Organização do carregamento, transporte, documentação e embarque no porto.",
  },
  {
    n: "06",
    t: "Encerramento",
    d: "Conferência dos registros e organização do dossiê técnico completo da operação.",
  },
];

function Step({ s, i }: { s: (typeof steps)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 45%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x }}
      className="group relative grid gap-6 border-t border-border py-10 md:grid-cols-[auto_1fr_1.2fr] md:items-baseline md:gap-12"
    >
      <span className="font-mono text-sm text-[var(--gold)]">{s.n}</span>
      <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{s.t}</h3>
      <p className="max-w-md text-muted-foreground">{s.d}</p>
      <span className="absolute -left-6 top-0 hidden h-px w-0 bg-[var(--lime)] transition-all duration-700 group-hover:w-6 md:block" />
      <span className="sr-only">Etapa {i + 1}</span>
    </motion.div>
  );
}

export function Metodo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 80%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="metodo" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="grid gap-16 lg:grid-cols-[0.85fr_1.6fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Método integrado
          </span>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Do planejamento ao embarque, em seis movimentos.
          </h2>
          <p className="mt-6 max-w-sm text-muted-foreground">
            Cada operação tem exigências próprias. O plano é individual — estrutura, sanidade,
            documentação e logística caminham juntas.
          </p>
        </div>

        <div ref={ref} className="relative pl-6 md:pl-0">
          <div className="absolute -left-0 top-0 h-full w-px bg-border md:-left-6">
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="h-full w-full bg-[var(--lime)]"
            />
          </div>
          {steps.map((s, i) => (
            <Step key={s.n} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
