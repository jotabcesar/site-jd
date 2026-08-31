import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { Contato } from "@/components/site/Contato";
import { siteMedia } from "@/lib/site-media";

export const Route = createFileRoute("/sefaz")({
  head: () => ({
    meta: [
      { title: "Defesas e regularizações SEFAZ — J&D Serviços Veterinários" },
      {
        name: "description",
        content:
          "Suporte técnico-documental perante a SEFAZ em todo o Brasil: reconstrução da operação, organização das evidências e apoio na elaboração de impugnações administrativas.",
      },
      { property: "og:title", content: "Defesas e regularizações SEFAZ — J&D" },
      {
        property: "og:description",
        content:
          "Reconstrução da cadeia documental, organização das provas e apoio à fundamentação administrativa no agronegócio e na exportação.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Sefaz,
});

const etapas = [
  {
    n: "01",
    t: "Análise da notificação",
    d: "Leitura do lançamento, dos fundamentos, dos prazos e das inconsistências aparentes.",
  },
  {
    n: "02",
    t: "Reconstrução da cadeia",
    d: "Cruzamento entre notas fiscais, GTA, contratos, documentos de exportação e evidências operacionais.",
  },
  {
    n: "03",
    t: "Organização das provas",
    d: "Montagem do dossiê técnico-documental e apoio à fundamentação administrativa.",
  },
];

const equipe = [
  {
    papel: "Médica-veterinária",
    nome: "Dra. Daniele Sleutjes Casale",
    d: "Reconstrução técnica e operacional dos fatos, análise dos registros sanitários, documentos da cadeia agropecuária e interface com a realidade da operação.",
    image: "/assets/sefaz/dra-daniele2.webp",
    alt: "Dra. Daniele Sleutjes Casale",
  },
  {
    papel: "Analista Jurídico e Diretor da J&D",
    nome: "Júlio Cesar Benedito",
    d: "Apoio contratual, documental e administrativo, organização de prazos, comunicações e evidências necessárias à instrução dos processos.",
    image: "/assets/sefaz/julio-cesar-benedito-apoio-contratual-jd.webp",
    alt: "Júlio Cesar Benedito — Analista Jurídico e Diretor da J&D",
  },
];

const compromissos = [
  "Atendimento nacional, com análise da legislação aplicável",
  "Proteção das informações comerciais e operacionais",
  "Organização cronológica das evidências",
  "Comunicação clara sobre prazos e pendências",
];

function Sefaz() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Defesas administrativas"
        title="Suporte técnico-documental perante a SEFAZ"
        lead="Reconstrução da operação, organização das evidências e apoio na elaboração de impugnações administrativas relacionadas ao agronegócio e à exportação, em todo o Brasil."
        ctaLabel="Enviar minha notificação"
        image={siteMedia.hero.projetos}
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Como atuamos
          </span>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Da realidade da operação ao dossiê de defesa
          </h2>
          <p className="mt-6 max-w-2xl text-muted-foreground">
            Uma defesa consistente precisa conectar fatos, contratos, documentos fiscais, registros
            sanitários, movimentações e prazos.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {etapas.map((e, i) => (
            <Reveal key={e.n} delay={i * 0.08}>
              <SpotlightCard className="h-full rounded-3xl border border-border bg-surface/40 p-8">
                <span className="font-mono text-sm text-[var(--gold)]">{e.n}</span>
                <h3 className="mt-4 text-lg font-semibold">{e.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Atuação integrada
          </span>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(1.7rem,3.4vw,2.7rem)] font-semibold tracking-[-0.03em]">
            Técnica, documentos e contratos no mesmo trabalho
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {equipe.map((p, i) => (
            <Reveal key={p.nome} delay={i * 0.1}>
              <SpotlightCard className="h-full rounded-3xl border border-border bg-surface/40 p-8">
                <img
                  src={p.image}
                  alt={p.alt}
                  loading="lazy"
                  className="mb-7 h-80 w-full rounded-2xl object-cover object-top"
                />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--gold)]">
                  {p.papel}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{p.nome}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <div className="rounded-3xl border border-border bg-surface/30 p-10">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Responsabilidades profissionais
            </span>
            <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em]">
              Atuação dentro das atribuições de cada profissional
            </h2>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              A J&amp;D presta apoio técnico e documental. Quando a representação jurídica ou
              atividade privativa da advocacia for necessária, o cliente deverá contar com
              profissional legalmente habilitado. Nenhum resultado é garantido: a decisão final
              pertence à autoridade administrativa competente e depende dos fatos, provas e
              legislação aplicável.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {compromissos.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--lime)]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
