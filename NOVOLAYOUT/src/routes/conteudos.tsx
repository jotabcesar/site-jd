import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { artigos } from "@/content/artigos";

export const Route = createFileRoute("/conteudos")({
  head: () => ({
    meta: [
      { title: "Conteúdos sobre saúde animal e operações veterinárias — J&D" },
      {
        name: "description",
        content:
          "Guias originais sobre exportação de animais, EPE, documentação, rastreabilidade, exames laboratoriais e bem-estar.",
      },
      { property: "og:title", content: "Conteúdos técnicos — J&D Serviços Veterinários" },
      {
        property: "og:description",
        content:
          "Quarentena, EPE, documentação sanitária, rastreabilidade, exames e transporte de animais.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Conteudos,
});

function Conteudos() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Conteúdo técnico"
        title="Conteúdos sobre saúde animal e operações veterinárias."
        lead="Guias originais sobre exportação de animais, EPE, documentação, rastreabilidade, exames laboratoriais e bem-estar."
      />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Informação clara para decisões mais bem preparadas
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {artigos.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.04}>
              <Link to="/conteudos/$slug" params={{ slug: a.slug }} className="block h-full">
                <SpotlightCard className="h-full rounded-3xl border border-border bg-surface/30 p-8 backdrop-blur-xl transition-colors hover:border-[var(--lime)]/40">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--gold)]">
                    {a.tag}
                  </span>
                  <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight">
                    {a.titulo}
                  </h2>
                  <p className="mt-3 text-sm text-muted-foreground">{a.resumo}</p>
                  <span className="mt-6 inline-block text-sm font-semibold text-[var(--lime)]">
                    Ler artigo →
                  </span>
                </SpotlightCard>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 rounded-2xl border-l-2 border-[var(--lime)] bg-surface/30 p-6 text-sm text-muted-foreground">
          Os artigos têm caráter educativo e não substituem avaliação veterinária, orientação
          jurídica ou consulta aos órgãos oficiais.
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
