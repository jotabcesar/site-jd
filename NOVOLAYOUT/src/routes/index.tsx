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
      <section id="chegada-dos-bovinos" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="font-display text-3xl font-semibold tracking-tight">A chegada dos bovinos</h2>
<<<<<<< HEAD
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,320px),1fr))",gap:"1.5rem"}}><figure><video className="mt-6 w-full rounded-3xl" aria-label="Filmagem da chegada dos bovinos da J&amp;D" controls playsInline preload="none" poster="/assets/chegada-bovinos.jpg" src="/assets/chegada-bovinos.mp4" width="1768" height="720"></video><figcaption>Primeira remessa ao Egito</figcaption></figure><figure><video className="mt-6 w-full rounded-3xl" aria-label="Recebimento complementar" controls playsInline preload="none" poster="/assets/recebimento-complementar.jpg" src="/assets/recebimento-complementar.mp4" width="1280" height="720"></video><figcaption>Recebimento complementar</figcaption></figure><figure><video className="mt-6 w-full rounded-3xl" aria-label="Entre a fazenda e o mar" controls playsInline preload="none" poster="/assets/entre-a-fazenda-e-o-mar.jpg" src="/assets/entre-a-fazenda-e-o-mar.mp4" width="1280" height="720"></video><figcaption>Entre a fazenda e o mar</figcaption></figure></div>
=======
        <p><a href="/voce-sabia/"><u>Você sabia? Aprenda sobre bovinos</u></a></p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,320px),1fr))",gap:"1.5rem"}}><figure><video className="mt-6 w-full rounded-3xl" aria-label="Filmagem da chegada dos bovinos da J&amp;D" controls playsInline preload="none" poster="/assets/chegada-bovinos.jpg" src="/assets/chegada-bovinos.mp4" width="1768" height="720"></video><figcaption>Primeira remessa ao Egito</figcaption></figure><figure><video className="mt-6 w-full rounded-3xl" aria-label="Recebimento complementar" controls playsInline preload="none" poster="/assets/recebimento-complementar.jpg" src="/assets/recebimento-complementar.mp4" width="1280" height="720"></video><figcaption>Recebimento complementar</figcaption></figure></div>
>>>>>>> c8d07c0 (Publica a primeira edição interativa de Você sabia sobre bovinos)
      </section>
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
