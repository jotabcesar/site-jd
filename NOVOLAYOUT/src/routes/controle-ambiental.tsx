import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  ClipboardList,
  FileCheck2,
  FileText,
  Landmark,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { Contato } from "@/components/site/Contato";

export const Route = createFileRoute("/controle-ambiental")({
  head: () => ({
    meta: [
      {
        title: "Controle Ambiental e Regularização | J&D Serviços Veterinários",
      },
      {
        name: "description",
        content:
          "Diagnóstico da propriedade, projetos, memoriais, adequações e organização e acompanhamento de processos ambientais, inclusive junto à CETESB.",
      },
      {
        property: "og:title",
        content: "Controle Ambiental e Regularização | J&D Serviços Veterinários",
      },
      {
        property: "og:description",
        content:
          "Estruturas preparadas para atender às exigências técnicas, sanitárias e ambientais.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://jdservicosveterinarios.com.br/controle-ambiental",
      },
    ],
  }),
  component: ControleAmbiental,
});

const escopos = [
  {
    icon: ClipboardList,
    n: "01",
    t: "Diagnóstico da propriedade",
    d: "Levantamento da estrutura existente, capacidade, fluxos, acessos e necessidades.",
  },
  {
    icon: FileText,
    n: "02",
    t: "Projeto e memoriais",
    d: "Organização de plantas, memoriais, fluxos e documentos técnicos aplicáveis.",
  },
  {
    icon: Landmark,
    n: "03",
    t: "Regularização ambiental",
    d: "Organização e acompanhamento dos processos ambientais, inclusive junto à CETESB.",
  },
  {
    icon: Building2,
    n: "04",
    t: "Adequações e obras",
    d: "Acompanhamento da evolução estrutural sem divulgar soluções confidenciais.",
  },
  {
    icon: FileCheck2,
    n: "05",
    t: "Manutenção da conformidade",
    d: "Atualização documental e suporte para preservar as condições da habilitação.",
  },
  {
    icon: Workflow,
    n: "06",
    t: "Regularização integrada",
    d: "Coordenação das frentes estruturais, ambientais, sanitárias e administrativas aplicáveis.",
  },
];

const etapas = [
  {
    n: "01",
    t: "Definição do escopo",
    d: "Definição do escopo e das informações necessárias.",
  },
  {
    n: "02",
    t: "Organização das entregas",
    d: "Organização das entregas técnicas e documentais.",
  },
  {
    n: "03",
    t: "Acompanhamento",
    d: "Acompanhamento das adequações e das solicitações oficiais.",
  },
  {
    n: "04",
    t: "Registro da evolução",
    d: "Registro da evolução do projeto e das providências adotadas.",
  },
];

const pontosEpe = [
  "Drenagem",
  "Água",
  "Limpeza",
  "Controle de acesso",
  "Manejo de resíduos",
  "Biosseguridade",
];

function ControleAmbiental() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Controle ambiental & regularização"
        title="Estruturas preparadas para atender às exigências técnicas, sanitárias e ambientais."
        lead="Da avaliação inicial à organização dos documentos, a J&D integra projeto, propriedade, órgãos competentes e execução das adequações."
        ctaLabel="Apresentar meu projeto"
        image="/assets/projetos/dra-daniele-projetos.webp"
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Escopo de atuação
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Planejamento que transforma exigências em etapas executáveis.
          </h2>
          <p className="mt-6 max-w-2xl text-muted-foreground">
            Cada propriedade possui condições próprias. O trabalho começa pela leitura técnica do
            local e segue com a definição das providências necessárias.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {escopos.map((escopo, i) => (
            <Reveal key={escopo.n} delay={i * 0.05}>
              <SpotlightCard className="h-full p-8">
                <div className="flex items-center justify-between">
                  <escopo.icon className="size-6 text-[var(--gold)]" strokeWidth={1.5} />
                  <span className="font-mono text-xs text-muted-foreground">{escopo.n}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">
                  {escopo.t}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{escopo.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface/20 px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Contexto de EPE
            </span>
            <h2 className="mt-6 max-w-xl font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              A leitura ambiental faz parte da avaliação da estrutura.
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              Na avaliação de estruturas e Estabelecimentos de Pré-Embarque, a leitura técnica
              considera pontos ligados à operação, à organização do local e à manutenção das
              condições necessárias. O escopo é definido conforme a realidade de cada propriedade.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-3 sm:grid-cols-2">
              {pontosEpe.map((ponto, i) => (
                <div
                  key={ponto}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 px-5 py-5 backdrop-blur-xl"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--lime)]/30 bg-[var(--lime)]/10 font-mono text-[10px] text-[var(--lime)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium">{ponto}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Como conduzimos
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Clareza sobre responsabilidades, prazos e dependências.
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border/60 md:grid-cols-2 lg:grid-cols-4">
          {etapas.map((etapa, i) => (
            <li key={etapa.n} className="bg-background p-8">
              <Reveal delay={i * 0.06}>
                <span className="font-mono text-xs text-[var(--gold)]">{etapa.n}</span>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-tight">
                  {etapa.t}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{etapa.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-border bg-surface/30 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="min-h-[26rem]">
            <img
              src="/assets/epe0033/epe0033-reabilitacao-abril2023.webp"
              alt="Vista aérea da EPE 0033/SP/BR"
              loading="lazy"
              className="h-full min-h-[26rem] w-full object-cover"
            />
          </Reveal>

          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <Reveal delay={0.08}>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
                Experiência real · EPE 0033/SP/BR
              </span>
              <h2 className="mt-6 font-display text-[clamp(2rem,3.5vw,3.1rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
                Uma trajetória construída no campo.
              </h2>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Reabilitação, regularização ambiental, ampliação estrutural e operações acompanhadas
                pela J&amp;D desde 2023.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                A J&amp;D iniciou e conduziu o processo integrando as frentes técnica, documental e
                ambiental para preparar a propriedade para a retomada de suas atividades.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Reabilitação", "CETESB", "Ampliação", "Acompanhamento técnico"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-background/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--gold)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <div className="grid gap-8 rounded-[2rem] border border-border bg-background/60 p-8 backdrop-blur-xl md:grid-cols-[auto_1fr] md:p-10">
            <ShieldCheck className="size-7 text-[var(--lime)]" strokeWidth={1.5} />
            <div>
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                Confidencialidade em cada projeto
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                Localizações, clientes, desenhos técnicos e documentos oficiais não são divulgados.
                As informações são apresentadas de forma resumida para preservar a propriedade, os
                clientes e a metodologia aplicada.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/projetos"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
                >
                  Projetos &amp; regularizações
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
                <Link
                  to="/conteudos/$slug"
                  params={{ slug: "o-que-e-epe-etapas" }}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
                >
                  Entenda o que é uma EPE
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
