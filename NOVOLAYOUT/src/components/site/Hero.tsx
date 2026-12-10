import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { siteMedia } from "@/lib/site-media";
import { Counter } from "./Counter";

const words = ["Da", "propriedade", "ao", "embarque."];

const slides = [
  {
    src: siteMedia.hero.epe0033,
    alt: "Vista aérea da Estação de Pré-Embarque EPE 0033/SP/BR acompanhada pela J&D",
  },
  {
    src: siteMedia.hero.epe0051,
    alt: "EPE 0051/SP/BR — Fazenda Felicidade, habilitação acompanhada pela J&D",
  },
  {
    src: siteMedia.hero.projetos,
    alt: "Responsável técnica da J&D em projeto de estrutura no campo",
  },
  {
    src: siteMedia.hero.laboratorio,
    alt: "Suporte laboratorial e coleta de amostras conduzidos pela J&D",
  },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, 220]), {
    stiffness: 80,
    damping: 20,
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1.2]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden grain">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={index}
            src={slides[index]!.src}
            alt={slides[index]!.alt}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/30 to-transparent" />
      </motion.div>

      <div className="absolute bottom-8 right-8 z-20 hidden gap-2 md:flex">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Ver imagem ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === index ? "w-10 bg-[var(--lime)]" : "w-4 bg-foreground/30"
            }`}
          />
        ))}
      </div>

      {/* auroras */}
      <div className="pointer-events-none absolute -left-40 top-1/4 size-[38rem] rounded-full bg-[var(--primary)]/25 blur-[140px] animate-float-slow" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-[34rem] rounded-full bg-[var(--gold)]/20 blur-[150px] animate-float-slow [animation-delay:-6s]" />

      <motion.img
        src={siteMedia.logo}
        alt=""
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute right-6 top-28 hidden w-[26rem] animate-float-slow lg:block"
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-16 pt-40">
        <motion.div style={{ opacity: fade }}>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/40 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground backdrop-blur-xl"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-[var(--lime)]" />
            Exportação de animais vivos
          </motion.span>

          <h1 className="mt-8 max-w-5xl font-display text-[clamp(2.8rem,8vw,7rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
            {words.map((w, i) => (
              <motion.span
                key={w + i}
                initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className={`mr-[0.25em] inline-block ${i >= 2 ? "shimmer-text" : ""}`}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            A J&amp;D agora também é exportadora de bovinos vivos. Nossa equipe veterinária acompanha os animais da propriedade ao embarque.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="https://wa.me/5516997741402"
              className="group relative overflow-hidden rounded-full bg-[var(--lime)] px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
            >
              Apresente sua operação
            </a>
            <Link
              to="/exportacao"
              className="rounded-full border border-border px-8 py-4 text-sm font-semibold text-foreground backdrop-blur-xl transition-colors hover:bg-secondary"
            >
              Conheça o processo
            </Link>
            <a href="/voce-sabia/" className="rounded-full border border-border px-8 py-4 text-sm font-semibold text-foreground backdrop-blur-xl transition-colors hover:bg-secondary">
              Você sabia?
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border/60 md:grid-cols-4"
        >
          {[
            { v: <Counter to={6} />, l: "etapas coordenadas" },
            { v: <Counter to={100} suffix="%" />, l: "rastreabilidade documental" },
            { v: <Counter to={2} />, l: "EPEs acompanhadas" },
            { v: <Counter to={3} />, l: "projetos em desenvolvimento" },
          ].map((s, i) => (
            <div key={i} className="bg-background/60 p-6 backdrop-blur-xl">
              <div className="font-display text-3xl font-semibold text-[var(--gold)]">{s.v}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
