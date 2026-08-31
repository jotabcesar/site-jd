import { createFileRoute } from "@tanstack/react-router";
import { Contato } from "@/components/site/Contato";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SpotlightCard } from "@/components/site/SpotlightCard";

export const Route = createFileRoute("/responsabilidade-tecnica")({
  head: () => ({
    meta: [
      { title: "Responsabilidade Técnica Veterinária | J&D" },
      {
        name: "description",
        content:
          "Responsabilidade técnica veterinária para EPEs, propriedades e operações pecuárias.",
      },
      { property: "og:title", content: "Responsabilidade Técnica Veterinária | J&D" },
      {
        property: "og:description",
        content:
          "Responsabilidade técnica veterinária para EPEs, propriedades e operações pecuárias.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://jdservicosveterinarios.com.br/responsabilidade-tecnica.html",
      },
    ],
  }),
  component: ResponsabilidadeTecnica,
});

const rotinas = [
  {
    title: "Rotinas sanitárias",
    description: "Definição e verificação dos procedimentos aplicáveis aos animais e à estrutura.",
  },
  {
    title: "Bem-estar animal",
    description: "Avaliação de condições de alojamento, manejo, água, alimentação e ocorrências.",
  },
  {
    title: "Relatórios e rastreabilidade",
    description: "Registros que permitam compreender o histórico e as providências adotadas.",
  },
] as const;

const registros = [
  "Planejamento sanitário e registros",
  "Orientação de equipes e procedimentos",
  "Acompanhamento de alojamento e quarentena",
  "Interface técnica dentro das atribuições profissionais",
] as const;

const imagensDeCampo = [
  {
    src: "/assets/responsabilidade/acompanhamento-operacional-rt-jd.webp",
    alt: "Acompanhamento operacional veterinário",
    caption: "Acompanhamento técnico próximo à rotina da propriedade.",
  },
  {
    src: "/assets/responsabilidade/estrutura-pecuaria-rt-jd-webp.webp",
    alt: "Vista de estrutura pecuária acompanhada pela J&D",
    caption: "Estruturas avaliadas conforme a finalidade e a operação.",
  },
  {
    src: "/assets/responsabilidade/ra-daniele-trajetoria-campo.webp",
    alt: "Dra. Daniele em atividade a campo",
    caption: "Experiência construída dentro das operações pecuárias.",
  },
] as const;

function ResponsabilidadeTecnica() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Responsabilidade técnica"
        title="Presença veterinária, registros e orientação para uma operação responsável."
        lead="Acompanhamento técnico de propriedades, EPEs, alojamentos e quarentenas, dentro das atribuições profissionais e do escopo contratado."
        ctaLabel="Solicitar avaliação"
        image="/assets/responsabilidade/responsabilidade-tecnica-jd.webp"
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <figure className="overflow-hidden rounded-[2rem] border border-border bg-surface/30">
              <img
                src="/assets/responsabilidade/dra-daniele-trajetoria-jd.webp"
                alt="Dra. Daniele Sleutjes Casale, médica-veterinária e responsável técnica da J&D"
                className="aspect-[4/3] size-full object-cover"
              />
            </figure>
          </Reveal>

          <Reveal delay={0.08}>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Condução técnica
            </span>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Dra. Daniele Sleutjes Casale
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Médica-veterinária, mestre em Produção Animal e Responsável Técnica da J&amp;D, com
              experiência prática em EPEs, sanidade, bem-estar animal e operações de exportação.
            </p>
            <div className="mt-8 space-y-3">
              {registros.map((registro) => (
                <div
                  key={registro}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-surface/30 px-5 py-4 text-sm"
                >
                  <span aria-hidden className="mt-0.5 text-[var(--lime)]">
                    ✓
                  </span>
                  <span>{registro}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-border bg-surface/20 px-6 py-24">
        <div className="pointer-events-none absolute left-1/2 top-0 size-[34rem] -translate-x-1/2 rounded-full bg-[var(--primary)]/10 blur-[150px]" />
        <div className="relative mx-auto max-w-7xl">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
              Responsabilidade em campo
            </span>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Decisões documentadas e acompanhamento próximo
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {rotinas.map((rotina, index) => (
              <Reveal key={rotina.title} delay={index * 0.06}>
                <SpotlightCard className="h-full p-8">
                  <span className="font-mono text-xs text-[var(--gold)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                    {rotina.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {rotina.description}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {imagensDeCampo.map((imagem, index) => (
            <Reveal key={imagem.src} delay={index * 0.06}>
              <figure className="group h-full overflow-hidden rounded-3xl border border-border bg-surface/30">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={imagem.src}
                    alt={imagem.alt}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="p-6 text-sm leading-relaxed text-muted-foreground">
                  {imagem.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 py-16">
        <Reveal>
          <div className="mx-auto max-w-5xl rounded-[2rem] border border-border bg-surface/35 p-10 text-center backdrop-blur-xl md:p-16">
            <h2 className="font-display text-[clamp(1.9rem,4vw,3.2rem)] font-semibold leading-tight tracking-[-0.03em]">
              Precisa de responsabilidade técnica para sua estrutura ou operação?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              Apresente a propriedade, a finalidade do serviço e o cronograma esperado.
            </p>
            <a
              href="https://wa.me/5516997741402"
              className="mt-8 inline-flex rounded-full bg-[var(--lime)] px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
            >
              Falar com a responsável técnica
            </a>
          </div>
        </Reveal>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
