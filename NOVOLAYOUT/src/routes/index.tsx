import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Metodo } from "@/components/site/Metodo";
import { Frentes } from "@/components/site/Frentes";
import { Operacoes } from "@/components/site/Operacoes";
import { Parceiros } from "@/components/site/Parceiros";
import { Contato } from "@/components/site/Contato";
import { SiteFooter } from "@/components/site/SiteFooter";
import { IntroVideo } from "@/components/site/IntroVideo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "J&D Serviços Veterinários — Exportação de bovinos vivos e EPE",
      },
      {
        name: "description",
        content:
          "Estruturamos operações de exportação de bovinos vivos: habilitação de EPE, quarentena, sanidade, documentação e embarque com rastreabilidade técnica.",
      },
      {
        property: "og:title",
        content: "J&D Serviços Veterinários — Exportação de bovinos vivos",
      },
      {
        property: "og:description",
        content:
          "Do curral ao navio: habilitação de EPE, quarentena, sanidade, documentação e logística de embarque conduzidas por equipe veterinária.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <main className="relative">
      <IntroVideo />
      <motion.div
        style={{ scaleX, transformOrigin: "left" }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-[var(--lime)]"
      />
      <Nav />
      <Hero />
      <Marquee />
      <Metodo />
      <Frentes />
      <Operacoes />
      <Parceiros />

      <Contato />
      <SiteFooter />
    </main>
  );
}
