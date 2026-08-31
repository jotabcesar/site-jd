import { createFileRoute } from "@tanstack/react-router";
import { Contato } from "@/components/site/Contato";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SpotlightCard } from "@/components/site/SpotlightCard";

export const Route = createFileRoute("/experiencia-epe0033")({
  head: () => ({
    meta: [
      { title: "EPE 0033/SP/BR | Portfólio J&D" },
      {
        name: "description",
        content: "Reabilitação, adequações e operações acompanhadas pela J&D na EPE 0033/SP/BR.",
      },
      { property: "og:title", content: "EPE 0033/SP/BR | Portfólio J&D" },
      {
        property: "og:description",
        content: "Reabilitação, adequações e operações acompanhadas pela J&D na EPE 0033/SP/BR.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://jdservicosveterinarios.com.br/experiencia-epe0033.html",
      },
    ],
  }),
  component: ExperienciaEpe0033,
});

const registrosIniciais = [
  {
    src: "/assets/epe0033/epe0033-reabilitacao-abril2023.webp",
    alt: "Vista aérea da EPE 0033",
    caption: "Reabilitação concluída e regularização ambiental junto à CETESB.",
  },
  {
    src: "/assets/epe0033/epe0033-ampliacao-junho2023.webp",
    alt: "Ampliação da EPE 0033",
    caption: "Ampliação da estrutura de confinamento — junho de 2023.",
  },
  {
    src: "/assets/epe0033/epe0033-construcao-novo-confinamento.webp",
    alt: "Novo confinamento na EPE 0033",
    caption: "Novo confinamento com acompanhamento técnico da J&D.",
  },
];

const processos = [
  "Primeiro processo — maio e junho de 2023",
  "Segundo processo — junho e julho de 2023",
  "Alojamento, quarentena e preparação operacional",
  "Registros e rastreabilidade da experiência",
];

function ExperienciaEpe0033() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Experiência 01 · EPE 0033/SP/BR"
        title="Uma trajetória construída no campo."
        lead="Reabilitação, regularização ambiental, ampliação estrutural e operações acompanhadas pela J&D desde 2023."
        image="/assets/epe0033/epe0033-reabilitacao-abril2023.webp"
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Abril de 2023
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Reabilitação da EPE
          </h2>
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
            A J&amp;D iniciou e conduziu o processo integrando as frentes técnica, documental e
            ambiental para preparar a propriedade para a retomada de suas atividades.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {registrosIniciais.map((registro, index) => (
            <Reveal key={registro.src} delay={index * 0.06}>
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

      <section className="relative overflow-hidden border-y border-border bg-surface/30 px-6 py-24">
        <div className="pointer-events-none absolute right-0 top-0 size-96 rounded-full bg-[var(--primary)]/15 blur-[140px]" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Operações de 2023
            </span>
            <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Dois processos de alojamento e exportação para a Turquia
            </h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
              Após a reabilitação, a J&amp;D conduziu dois processos que, juntos, envolveram 12.800
              bovinos machos, com acompanhamento do alojamento, quarentena e preparação dos lotes.
            </p>
          </Reveal>

          <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <img
                src="/assets/epe0033/epe0033-exportacao-turquia-oceandrover-junho2023.webp"
                alt="Navio Ocean Drover na operação para a Turquia"
                loading="lazy"
                className="h-full min-h-80 w-full rounded-3xl border border-border object-cover"
              />
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {processos.map((processo, index) => (
                <Reveal key={processo} delay={index * 0.05}>
                  <SpotlightCard className="h-full p-6">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--lime)]/40 font-mono text-[10px] text-[var(--lime)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-relaxed text-foreground">{processo}</p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <Reveal>
          <img
            src="/assets/epe0033/epe0033-adequacao-semiconfinamento.webp"
            alt="Semiconfinamento adequado na EPE 0033"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl border border-border object-cover"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Evolução estrutural
          </span>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Adequações voltadas ao bem-estar animal
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Acompanhamento das melhorias no semiconfinamento e no curral de manejo, registrando a
            evolução da propriedade sem divulgar soluções técnicas confidenciais.
          </p>
          <p className="mt-6 rounded-2xl border border-[var(--gold)]/25 bg-[var(--gold)]/5 p-5 text-sm leading-relaxed text-muted-foreground">
            As informações são apresentadas de forma resumida para preservar a propriedade, os
            clientes e a metodologia aplicada.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Encerramento da experiência
          </span>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Trajetória de evolução, estrutura e resultados reais
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Cada etapa contribuiu para construir a atuação da J&amp;D dentro das Estações de
            Pré-Embarque.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <img
            src="/assets/epe0033/epe0033-trajetoria-construida-no-campo.webp"
            alt="Animais alojados na EPE 0033"
            loading="eager"
            className="aspect-[4/3] w-full rounded-3xl border border-border object-cover"
          />
        </Reveal>
      </section>

      <section className="px-6 py-20">
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-border bg-surface/40 p-10 text-center backdrop-blur-xl md:p-16">
            <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em]">
              Qual é a próxima etapa da sua EPE?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              Habilitação, regularização, ampliação, alojamento ou planejamento de uma operação.
            </p>
            <a
              href="https://wa.me/5516997741402"
              className="mt-8 inline-flex rounded-full bg-[var(--lime)] px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
            >
              Apresentar meu projeto
            </a>
          </div>
        </Reveal>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
