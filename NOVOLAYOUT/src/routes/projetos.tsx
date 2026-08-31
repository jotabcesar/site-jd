import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { Contato } from "@/components/site/Contato";
import { siteMedia } from "@/lib/site-media";

export const Route = createFileRoute("/projetos")({
  head: () => ({
    meta: [
      { title: "Projetos e regularizações — J&D Serviços Veterinários" },
      {
        name: "description",
        content:
          "Diagnóstico da propriedade, projeto e memoriais, habilitação de EPE, regularização ambiental e manutenção da conformidade.",
      },
      { property: "og:title", content: "Projetos e regularizações — J&D" },
      {
        property: "og:description",
        content:
          "Estruturas preparadas para atender às exigências técnicas, sanitárias e ambientais.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projetos,
});

const etapas = [
  {
    n: "01",
    t: "Diagnóstico da propriedade",
    d: "Levantamento da estrutura existente, capacidade, fluxos, acessos e necessidades.",
  },
  {
    n: "02",
    t: "Projeto e memoriais",
    d: "Organização de plantas, memoriais, fluxos e documentos técnicos aplicáveis.",
  },
  {
    n: "03",
    t: "Habilitação de EPE",
    d: "Condução técnica do processo e preparação para inspeções e exigências.",
  },
  {
    n: "04",
    t: "Regularização ambiental",
    d: "Organização e acompanhamento dos processos ambientais, inclusive junto à CETESB.",
  },
  {
    n: "05",
    t: "Adequações e obras",
    d: "Acompanhamento da evolução estrutural sem divulgar soluções confidenciais.",
  },
  {
    n: "06",
    t: "Manutenção da conformidade",
    d: "Atualização documental e suporte para preservar as condições da habilitação.",
  },
];

const reservados = [
  {
    t: "Projeto reservado A",
    s: "Nova habilitação de EPE",
    d: "Diagnóstico da propriedade, definição de fluxos e organização das entregas técnicas e documentais.",
  },
  {
    t: "Projeto reservado B",
    s: "Adequação e ampliação",
    d: "Revisão de capacidade, circulação, manejo, biosseguridade e pontos de controle da estrutura.",
  },
  {
    t: "Projeto reservado C",
    s: "Regularização integrada",
    d: "Coordenação das frentes estruturais, ambientais, sanitárias e administrativas aplicáveis.",
  },
];

function Projetos() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Projetos & regularizações"
        title="Estruturas preparadas para atender às exigências."
        lead="Da avaliação inicial à organização dos documentos, a J&D integra projeto, propriedade, órgãos competentes e execução das adequações."
        ctaLabel="Apresentar meu projeto"
        image={siteMedia.portfolio.projetos}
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

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {etapas.map((e, i) => (
            <Reveal key={e.n} delay={i * 0.05}>
              <SpotlightCard className="h-full rounded-3xl border border-border bg-surface/30 p-8 backdrop-blur-xl">
                <span className="font-mono text-xs text-[var(--gold)]">{e.n}</span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{e.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{e.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Expansão 2026
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Novas estruturas, novas EPEs, novas possibilidades.
          </h2>
          <p className="mt-6 max-w-2xl text-muted-foreground">
            Três novos processos de habilitação estão em desenvolvimento. As representações são
            apresentadas de forma resumida para preservar integralmente o sigilo dos projetos e das
            unidades.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reservados.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.06}>
              <div className="h-full rounded-3xl border border-border bg-background/60 p-8 backdrop-blur-xl">
                <span className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--gold)]">
                  {r.t}
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{r.s}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{r.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          Localizações, clientes, desenhos técnicos e documentos oficiais não são divulgados.
        </p>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
