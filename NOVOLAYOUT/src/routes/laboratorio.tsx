import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { Contato } from "@/components/site/Contato";
import { siteMedia } from "@/lib/site-media";

export const Route = createFileRoute("/laboratorio")({
  head: () => ({
    meta: [
      { title: "Laboratório e diagnóstico veterinário — J&D" },
      {
        name: "description",
        content:
          "Coletas planejadas, rastreabilidade das amostras e gestão de resultados para pets, bovinos, equinos e operações de exportação.",
      },
      { property: "og:title", content: "Laboratório e diagnóstico veterinário — J&D" },
      {
        property: "og:description",
        content: "Rigor na coleta, rastreabilidade das amostras e orientação técnica.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Laboratorio,
});

const atendimentos = [
  {
    n: "01",
    t: "Exportação bovina",
    d: "Planejamento de exames previstos no protocolo aplicável, coletas e controle de prazos.",
  },
  {
    n: "02",
    t: "Bovinos e equinos",
    d: "Hemogramas, perfis bioquímicos, sorologias e outros exames conforme indicação.",
  },
  { n: "03", t: "Pets", d: "Exames de rotina, apoio diagnóstico e acompanhamento clínico." },
  {
    n: "04",
    t: "Coleta a campo",
    d: "Procedimentos cuidadosos, identificação das amostras e acondicionamento adequado.",
  },
  {
    n: "05",
    t: "Rastreabilidade",
    d: "Vinculação entre animal, amostra, solicitação e resultado laboratorial.",
  },
  {
    n: "06",
    t: "Gestão de resultados",
    d: "Organização dos laudos e orientação sobre os próximos passos técnicos.",
  },
];

const faq = [
  {
    q: "O laboratório é habilitado pelo MAPA?",
    a: "Sim. O MAXVET é habilitado pelo MAPA, respeitando o escopo e os requisitos aplicáveis.",
  },
  {
    q: "Diagnóstico de gestação é exame laboratorial?",
    a: "Não. É um procedimento veterinário específico e não deve ser confundido com análise laboratorial.",
  },
  {
    q: "Um resultado libera uma exportação?",
    a: "Não isoladamente. A autorização depende de todas as exigências e da avaliação dos órgãos competentes.",
  },
];

function Laboratorio() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Laboratório"
        title="Laboratório e diagnóstico veterinário."
        lead="Atendimento para pets, bovinos, equinos e outros animais de grande porte, com planejamento de coletas e integração com laboratório veterinário parceiro."
        ctaLabel="Agendar atendimento"
        image={siteMedia.portfolio.laboratorio}
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <div className="grid items-center gap-10 rounded-[2rem] border border-border bg-surface/30 p-10 backdrop-blur-xl md:grid-cols-[1fr_auto]">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
                Parceria técnica
              </span>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em]">
                J&amp;D e MAXVET: empresas parceiras
              </h2>
              <p className="mt-5 max-w-2xl text-muted-foreground">
                A J&amp;D realiza o planejamento técnico, a orientação, as coletas e a organização
                das informações. O MAXVET, localizado em Tatuí/SP, executa exames dentro do escopo
                de sua habilitação pelo MAPA.
              </p>
              <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
                O MAXVET não é propriedade da J&amp;D. Cada empresa permanece responsável por suas
                atividades e pelo escopo contratado.
              </p>
            </div>
            <img
              src={siteMedia.partners.maxvet}
              alt="Logo MaxVet"
              className="mx-auto h-32 w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Atendimentos
          </span>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em]">
            Diagnóstico para diferentes necessidades.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {atendimentos.map((a, i) => (
            <Reveal key={a.n} delay={i * 0.05}>
              <SpotlightCard className="h-full rounded-3xl border border-border bg-surface/30 p-8 backdrop-blur-xl">
                <span className="font-mono text-xs text-[var(--gold)]">{a.n}</span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{a.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{a.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24">
        <Reveal>
          <h2 className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em]">
            Informação clara antes da coleta.
          </h2>
        </Reveal>
        <div className="mt-10 space-y-4">
          {faq.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <details className="group rounded-2xl border border-border bg-background/60 p-6 backdrop-blur-xl">
                <summary className="cursor-pointer list-none font-medium">
                  {f.q}
                  <span className="float-right text-[var(--lime)] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
