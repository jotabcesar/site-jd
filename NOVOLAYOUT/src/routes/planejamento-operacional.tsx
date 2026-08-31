import { createFileRoute } from "@tanstack/react-router";
import { Contato } from "@/components/site/Contato";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SpotlightCard } from "@/components/site/SpotlightCard";

export const Route = createFileRoute("/planejamento-operacional")({
  head: () => ({
    meta: [
      { title: "Planejamento Operacional para Exportação | J&D" },
      {
        name: "description",
        content:
          "Planejamento técnico, sanitário, documental e logístico para operações de exportação de animais vivos.",
      },
      { property: "og:title", content: "Planejamento Operacional para Exportação | J&D" },
      {
        property: "og:description",
        content:
          "Planejamento técnico, sanitário, documental e logístico para operações de exportação de animais vivos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://jdservicosveterinarios.com.br/planejamento-operacional.html",
      },
    ],
  }),
  component: PlanejamentoOperacional,
});

const frentes = [
  {
    n: "01",
    title: "Fluxos operacionais",
    description:
      "Mapeamento da recepção, manejo, exames, vacinações, transporte, porto e embarque.",
  },
  {
    n: "02",
    title: "Equipes especializadas",
    description:
      "Definição de responsabilidades, treinamento e coordenação das rotinas técnicas e de manejo.",
  },
  {
    n: "03",
    title: "Cronogramas integrados",
    description:
      "Sincronização da quarentena, coletas, validade dos laudos, CVI e atracação da embarcação.",
  },
  {
    n: "04",
    title: "Controle de qualidade",
    description:
      "Checagens de infraestrutura, uniformidade do lote, carências e indicadores operacionais.",
  },
  {
    n: "05",
    title: "Bem-estar animal",
    description:
      "Fluxos de baixo estresse, controle de densidade, água, alimentação e conforto térmico.",
  },
  {
    n: "06",
    title: "Gestão de riscos",
    description:
      "Prevenção de atrasos, retenções, retrabalhos, estadias e custos operacionais adicionais.",
  },
] as const;

const resultados = [
  "Cronograma técnico consolidado",
  "Pontos críticos monitorados",
  "Comunicação coordenada entre os envolvidos",
] as const;

function PlanejamentoOperacional() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Planejamento operacional"
        title="Eficiência, sincronismo e rigor em cada etapa."
        lead="Conectamos a origem dos animais ao embarque final, coordenando prazos sanitários, bem-estar, documentação, equipes e logística."
        ctaLabel="Planejar uma operação"
        image="/background-sharp.webp"
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Como atuamos
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Controle e previsibilidade do início ao fim
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
            O planejamento é individualizado conforme o lote, a EPE, o destino, os protocolos
            sanitários e a janela do embarque.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {frentes.map((frente, index) => (
            <Reveal key={frente.n} delay={index * 0.05}>
              <SpotlightCard className="h-full p-8">
                <span className="font-mono text-xs text-[var(--gold)]">{frente.n}</span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                  {frente.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {frente.description}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-surface/20 px-6 py-24">
        <div className="pointer-events-none absolute -right-40 top-1/2 size-[36rem] -translate-y-1/2 rounded-full bg-[var(--primary)]/15 blur-[150px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Resultado
            </span>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Uma operação mais segura, transparente e previsível.
            </h2>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
              Produtores, exportadores, compradores e órgãos reguladores acompanham prazos e
              responsabilidades com clareza.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4">
              {resultados.map((resultado) => (
                <SpotlightCard key={resultado} className="px-6 py-5">
                  <div className="flex items-start gap-4">
                    <span aria-hidden className="mt-0.5 text-[var(--lime)]">
                      ✓
                    </span>
                    <span>{resultado}</span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-6 py-16">
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-border bg-surface/35 p-10 text-center backdrop-blur-xl md:p-16">
            <h2 className="font-display text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-[-0.03em]">
              Quer otimizar sua próxima exportação?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              Apresente o cenário à nossa equipe técnica e receba uma orientação inicial.
            </p>
            <a
              href="https://wa.me/5516997741402"
              className="mt-8 inline-flex rounded-full bg-[var(--lime)] px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
            >
              Conversar com a J&amp;D
            </a>
          </div>
        </Reveal>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
