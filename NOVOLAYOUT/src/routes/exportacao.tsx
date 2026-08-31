import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { Contato } from "@/components/site/Contato";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SpotlightCard } from "@/components/site/SpotlightCard";

export const Route = createFileRoute("/exportacao")({
  head: () => ({
    meta: [
      {
        title: "Exportação de Animais Vivos | J&D Serviços Veterinários",
      },
      {
        name: "description",
        content:
          "Suporte técnico, sanitário, documental e operacional para exportação de animais vivos, EPEs e quarentenas.",
      },
      {
        property: "og:title",
        content: "Exportação de Animais Vivos | J&D Serviços Veterinários",
      },
      {
        property: "og:description",
        content:
          "Suporte técnico especializado para estruturar e acompanhar a operação da propriedade ao embarque.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://jdservicosveterinarios.com.br/exportacao",
      },
    ],
  }),
  component: Exportacao,
});

const publicos = [
  {
    n: "01",
    t: "Produtores",
    d: "Avaliação dos animais, da propriedade e da viabilidade técnica.",
  },
  {
    n: "02",
    t: "Exportadores",
    d: "Organização sanitária, documental e operacional.",
  },
  {
    n: "03",
    t: "Investidores e compradores",
    d: "Leitura técnica da oportunidade e dos riscos envolvidos.",
  },
  {
    n: "04",
    t: "Responsáveis por EPEs",
    d: "Habilitação, adequação, manutenção e preparação da estrutura.",
  },
];

const etapas = [
  {
    n: "01",
    t: "Avaliação inicial",
    d: "Análise dos animais, da propriedade, do país de destino e da viabilidade técnica.",
  },
  {
    n: "02",
    t: "Estrutura e EPE",
    d: "Seleção, habilitação, regularização ou adequação da estrutura.",
  },
  {
    n: "03",
    t: "Planejamento sanitário e documental",
    d: "Exames, protocolos, controles, registros e documentos necessários.",
  },
  {
    n: "04",
    t: "Preparação e quarentena",
    d: "Acompanhamento técnico dos animais, da estrutura e dos procedimentos.",
  },
  {
    n: "05",
    t: "Logística e embarque",
    d: "Organização do carregamento, transporte, documentação e embarque.",
  },
  {
    n: "06",
    t: "Encerramento",
    d: "Conferência dos registros e organização do dossiê técnico da operação.",
  },
];

const frentes = [
  {
    t: "EPE e quarentena",
    d: "Avaliação, seleção, habilitação e adequação da estrutura.",
  },
  {
    t: "Responsabilidade técnica e assistência veterinária",
    d: "Planejamento sanitário e acompanhamento conforme a operação.",
  },
  {
    t: "Exames e suporte laboratorial",
    d: "Coletas, resultados, prazos e suporte documental.",
  },
  {
    t: "Projetos e adequações estruturais",
    d: "Plantas, memoriais, fluxos e adequações oficiais.",
  },
  {
    t: "Documentação e rastreabilidade",
    d: "Controles, registros, identificação dos lotes e dossiê técnico.",
  },
  {
    t: "Planejamento e acompanhamento operacional",
    d: "Cronogramas e integração do recebimento ao embarque.",
  },
];

const diferenciais = [
  "Atuação conduzida por médica-veterinária e mestre em Produção Animal",
  "Experiência prática em EPEs e operações de exportação",
  "Planejamento conforme propriedade, lote e país de destino",
  "Registros, rastreabilidade e confidencialidade das informações",
];

const experiencias = [
  {
    eyebrow: "Experiência 01 · EPE 0033/SP/BR",
    status: "Reabilitação concluída",
    title: "Uma trajetória construída no campo",
    description:
      "Reabilitação, regularização ambiental, ampliação estrutural e dois processos de alojamento e exportação acompanhados pela J&D.",
    image: "/assets/epe0033/reabilitacao-abril-2023.webp",
    alt: "Vista aérea da EPE 0033/SP/BR",
    to: "/experiencia-epe0033" as const,
    tags: ["Reabilitação", "CETESB", "Ampliação", "Exportação"],
  },
  {
    eyebrow: "Experiência 02 · EPE 0051/SP/BR",
    status: "Em operação",
    title: "Fazenda Felicidade",
    description:
      "Habilitação iniciada em 2023 e uma trajetória de alojamentos, exportações e evolução operacional.",
    image: "/assets/epe0051/epe0051-habilitacao-fazenda-felicidade.webp",
    alt: "Fazenda Felicidade no início da habilitação",
    to: "/experiencia-epe0051" as const,
    tags: ["Habilitação", "Alojamento", "Exportação", "Marco operacional"],
  },
];

function Exportacao() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Exportação de animais vivos"
        title="Da propriedade ao embarque: suporte técnico especializado para exportação de animais vivos."
        lead="A J&D planeja, organiza e acompanha as etapas técnicas, sanitárias, documentais e operacionais necessárias para transformar uma oportunidade comercial em uma operação estruturada."
        ctaLabel="Apresente sua operação"
        image="/assets/epe0033/reabilitacao-abril-2023.webp"
      />

      <section className="border-y border-border bg-surface/20 px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Estruturação da operação
            </span>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              Você tem os animais ou a oportunidade comercial. A J&amp;D estrutura o caminho até o
              embarque.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="leading-relaxed text-muted-foreground">
              Atuamos ao lado de produtores, exportadores, investidores, compradores e responsáveis
              por EPEs na avaliação da viabilidade e na organização de cada etapa da operação.
            </p>
            <div className="mt-8 flex gap-4 rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/5 p-6">
              <Info className="mt-0.5 size-5 shrink-0 text-[var(--gold)]" aria-hidden />
              <p className="text-sm leading-relaxed text-muted-foreground">
                A J&amp;D não compra nem exporta animais. Prestamos suporte técnico especializado
                para estruturar e acompanhar a operação.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Para quem atuamos
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Suporte adequado a cada participante da operação.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {publicos.map((publico, i) => (
            <Reveal key={publico.n} delay={i * 0.05}>
              <SpotlightCard className="h-full p-7">
                <span className="font-mono text-xs text-[var(--gold)]">{publico.n}</span>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-tight">
                  {publico.t}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{publico.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="processo" className="border-y border-border bg-surface/20 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Método integrado
            </span>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Do planejamento ao embarque.
            </h2>
            <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
              Cada operação possui exigências próprias. Por isso, a J&amp;D trabalha com
              planejamento individualizado, integrando estrutura, sanidade, documentação, logística
              e acompanhamento técnico.
            </p>
          </Reveal>

          <ol className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border/60 md:grid-cols-2 lg:grid-cols-3">
            {etapas.map((etapa, i) => (
              <li key={etapa.n} className="bg-background p-8">
                <Reveal delay={i * 0.05}>
                  <span className="font-mono text-xs text-[var(--gold)]">{etapa.n}</span>
                  <h3 className="mt-8 font-display text-xl font-semibold tracking-tight">
                    {etapa.t}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{etapa.d}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Rede de soluções integradas
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Uma operação, seis frentes coordenadas.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {frentes.map((frente, i) => (
            <Reveal key={frente.t} delay={i * 0.05}>
              <SpotlightCard className="h-full p-8">
                <span className="flex size-9 items-center justify-center rounded-full border border-[var(--lime)]/25 bg-[var(--lime)]/10 font-mono text-[10px] text-[var(--lime)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-tight">
                  {frente.t}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{frente.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/20 px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Diferenciais técnicos
            </span>
            <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Experiência técnica aplicada a cada operação.
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              A exportação de animais vivos exige integração entre conhecimento técnico, estrutura,
              sanidade, documentação e execução operacional.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-3">
              {diferenciais.map((diferencial) => (
                <div
                  key={diferencial}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 px-5 py-5 backdrop-blur-xl"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--lime)]/10 text-[var(--lime)]">
                    <Check className="size-4" aria-hidden />
                  </span>
                  <span className="text-sm font-medium">{diferencial}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Portfólio técnico e experiências reais
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Da regularização da propriedade à operação de exportação.
          </h2>
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
            A experiência da J&amp;D foi construída dentro das Estações de Pré-Embarque, integrando
            exigências estruturais, ambientais, sanitárias, documentais e operacionais.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {experiencias.map((experiencia, i) => (
            <Reveal key={experiencia.to} delay={i * 0.08}>
              <SpotlightCard className="h-full">
                <Link to={experiencia.to} className="group/link flex h-full flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                    <img
                      src={experiencia.image}
                      alt={experiencia.alt}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover/link:scale-[1.04]"
                    />
                    <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-background/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--lime)] backdrop-blur-xl">
                      {experiencia.status}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--gold)]">
                      {experiencia.eyebrow}
                    </span>
                    <h3 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.03em]">
                      {experiencia.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {experiencia.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {experiencia.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-background/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--lime)]">
                      Conheça esta experiência
                      <ArrowUpRight
                        className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <blockquote className="mt-16 border-l-2 border-[var(--gold)] pl-7 font-display text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-[-0.03em] text-foreground sm:pl-10">
            “O embarque é a última imagem. O nosso trabalho começa muito antes.”
          </blockquote>
        </Reveal>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
