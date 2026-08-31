import { createFileRoute } from "@tanstack/react-router";
import { Contato } from "@/components/site/Contato";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SpotlightCard } from "@/components/site/SpotlightCard";

export const Route = createFileRoute("/experiencia-epe0051")({
  head: () => ({
    meta: [
      { title: "EPE 0051/SP/BR | Portfólio J&D" },
      {
        name: "description",
        content:
          "Habilitação e operações acompanhadas pela J&D na Fazenda Felicidade, EPE 0051/SP/BR.",
      },
      { property: "og:title", content: "EPE 0051/SP/BR | Portfólio J&D" },
      {
        property: "og:description",
        content:
          "Habilitação e operações acompanhadas pela J&D na Fazenda Felicidade, EPE 0051/SP/BR.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://jdservicosveterinarios.com.br/experiencia-epe0051.html",
      },
    ],
  }),
  component: ExperienciaEpe0051,
});

const linhaDoTempo = [
  {
    ano: "2023",
    titulo: "Habilitação da Fazenda Felicidade",
    descricao: "Condução técnica e documental até a habilitação como EPE 0051/SP/BR.",
  },
  {
    ano: "2023",
    titulo: "Arábia Saudita",
    descricao: "Primeiro processo de alojamento e exportação após a habilitação.",
  },
  {
    ano: "2024",
    titulo: "Iraque e Turquia",
    descricao: "Novas operações e acompanhamento de processos de alojamento.",
  },
  {
    ano: "2024",
    titulo: "Processo para o Marrocos",
    descricao: "Alojamento conduzido, sem sugerir embarque quando a etapa não foi realizada.",
  },
  {
    ano: "2025",
    titulo: "Argélia",
    descricao: "Operações destinadas à engorda, com acompanhamento técnico da J&D.",
  },
  {
    ano: "2025",
    titulo: "Duas operações simultâneas",
    descricao: "Marco operacional com dois exportadores distintos na mesma EPE.",
  },
];

const registrosInternacionais = [
  {
    src: "/assets/epe0051/epe0051-exportacao-arabia-saudita-queensland.webp",
    alt: "Operação para a Arábia Saudita",
    caption: "Operação vinculada ao navio Queensland.",
  },
  {
    src: "/assets/epe0051/ocean-drover-turq-2024.webp",
    alt: "Ocean Drover em operação para a Turquia",
    caption: "Operação destinada à Turquia em 2024.",
  },
  {
    src: "/assets/epe0051/epe0051-exportacao-argelia-wmf-express-2025.webp",
    alt: "WMF Express em operação para a Argélia",
    caption: "Operação destinada à Argélia em 2025.",
  },
  {
    src: "/assets/epe0051/epe0051-processo-marrocos-setembro2024.webp",
    alt: "Bovinos alojados para processo destinado ao Marrocos",
    caption: "Processo de alojamento conduzido em setembro de 2024.",
  },
  {
    src: "/assets/epe0051/epe0051-exportacao-iraque-al-kuwait.webp",
    alt: "Operação destinada ao Iraque",
    caption: "Registro de operação destinada ao Iraque.",
  },
  {
    src: "/assets/epe0051/epe0051-argelia-wmf-express-2600-bovinos-2026.webp",
    alt: "Operação para a Argélia",
    caption: "Continuidade da experiência operacional.",
  },
];

function ExperienciaEpe0051() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Experiência 02 · EPE 0051/SP/BR · Fazenda Felicidade"
        title="Habilitação, evolução e operações internacionais."
        lead="Trajetória iniciada em julho de 2023, com habilitação concluída em 18 de setembro de 2023 e novos processos acompanhados pela J&D."
        image="/assets/epe0051/epe0051-habilitacao-fazenda-felicidade.webp"
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Linha de experiências
          </span>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Da habilitação a diferentes destinos internacionais
          </h2>
        </Reveal>

        <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-[var(--lime)]/30 to-transparent lg:block" />
          {linhaDoTempo.map((etapa, index) => (
            <Reveal key={`${etapa.ano}-${etapa.titulo}`} delay={index * 0.05}>
              <SpotlightCard className="h-full p-8">
                <span className="inline-flex rounded-full border border-[var(--gold)]/35 bg-[var(--gold)]/5 px-3 py-1 font-mono text-xs text-[var(--gold)]">
                  {etapa.ano}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                  {etapa.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {etapa.descricao}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-surface/30 px-6 py-24">
        <div className="pointer-events-none absolute -right-24 top-0 size-[34rem] rounded-full bg-[var(--primary)]/15 blur-[150px]" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Marco técnico
            </span>
            <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Dois exportadores, uma mesma Estação de Pré-Embarque
            </h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
              Em setembro de 2025, a J&amp;D participou da construção e execução de uma configuração
              operacional simultânea vinculada a dois exportadores, preservando segregação,
              controles e responsabilidades.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <img
              src="/assets/epe0051/epe0051-operacoes-simultaneas-wmf-express-2025.webp"
              alt="Marco de operações simultâneas na EPE 0051"
              loading="lazy"
              className="max-h-[35rem] w-full rounded-3xl border border-border object-cover"
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {registrosInternacionais.map((registro, index) => (
            <Reveal key={registro.src} delay={index * 0.05}>
              <SpotlightCard className="h-full">
                <figure className="flex h-full flex-col">
                  <img
                    src={registro.src}
                    alt={registro.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <figcaption className="flex-1 p-6 text-sm leading-relaxed text-muted-foreground">
                    {registro.caption}
                  </figcaption>
                </figure>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-20">
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-border bg-surface/40 p-10 text-center backdrop-blur-xl md:p-16">
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em]">
              Quer estruturar uma nova operação em uma EPE?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              A J&amp;D avalia estrutura, sanidade, documentos, cronograma e responsabilidades.
            </p>
            <a
              href="https://wa.me/5516997741402"
              className="mt-8 inline-flex rounded-full bg-[var(--lime)] px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
            >
              Avaliar minha operação
            </a>
          </div>
        </Reveal>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
