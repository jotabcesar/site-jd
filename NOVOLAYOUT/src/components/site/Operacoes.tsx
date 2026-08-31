import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { siteMedia } from "@/lib/site-media";
import { Reveal } from "./Reveal";

const cards = [
  {
    img: siteMedia.portfolio.epe0033,
    tag: "EPE 0033/SP/BR",
    t: "Uma trajetória construída no campo",
    d: "Reabilitação, regularização ambiental, ampliação estrutural e dois processos de alojamento e exportação acompanhados pela J&D.",
    to: "/experiencia-epe0033",
  },
  {
    img: siteMedia.portfolio.epe0051,
    tag: "EPE 0051/SP/BR",
    t: "Fazenda Felicidade",
    d: "Habilitação iniciada em 2023 e uma trajetória de alojamentos, exportações e evolução operacional.",
    to: "/experiencia-epe0051",
  },
  {
    img: siteMedia.portfolio.projetos,
    tag: "Projetos e regularizações",
    t: "Estruturas preparadas para as exigências",
    d: "Da avaliação inicial à organização dos documentos, integrando projeto, propriedade, órgãos competentes e execução das adequações.",
    to: "/projetos",
  },
  {
    img: siteMedia.portfolio.laboratorio,
    tag: "Laboratório",
    t: "Exames e suporte laboratorial",
    d: "Coletas, resultados, prazos e suporte documental conduzidos com acompanhamento técnico.",
    to: "/laboratorio",
  },
];

export function Operacoes() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  return (
    <section id="operacoes" className="py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Portfólio técnico e experiências reais
          </span>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-2xl font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Experiência construída dentro do campo.
            </h2>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Arraste para explorar →
            </p>
          </div>
        </Reveal>
      </div>

      <div ref={trackRef} className="mt-14 overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={{ left: -1400, right: 0 }}
          dragElastic={0.08}
          className="flex cursor-grab gap-6 px-6 active:cursor-grabbing"
        >
          {cards.map((c, i) => (
            <motion.article
              key={c.t}
              onHoverStart={() => setActive(i)}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="relative w-[85vw] shrink-0 overflow-hidden rounded-[2rem] border border-border sm:w-[26rem]"
            >
              <Link to={c.to} aria-label={`Abrir ${c.t}`} className="absolute inset-0 z-10" />
              <img
                src={c.img}
                alt={c.t}
                loading="lazy"
                draggable={false}
                className={`h-[30rem] w-full object-cover transition-all duration-700 ${
                  active === i ? "scale-105 brightness-100" : "brightness-[0.55]"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <span className="rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--gold)] backdrop-blur-xl">
                  {c.tag}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
                <span className="mt-5 inline-flex text-xs font-semibold uppercase tracking-widest text-[var(--lime)]">
                  Abrir experiência →
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
