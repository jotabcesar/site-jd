import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { Contato } from "@/components/site/Contato";
import { siteMedia } from "@/lib/site-media";

export const Route = createFileRoute("/loja")({
  head: () => ({
    meta: [
      { title: "Loja J&D — Produtos, insumos e oportunidades" },
      {
        name: "description",
        content:
          "Condições oferecidas pela J&D e por empresas, fornecedores e cooperativas parceiras, com identificação clara de cada responsável.",
      },
      { property: "og:title", content: "Loja J&D — Produtos e oportunidades" },
      {
        property: "og:description",
        content: "Produtos, insumos e oportunidades selecionadas para a rotina do campo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Loja,
});

const comoFunciona = [
  { n: "01", t: "Ofertas J&D", d: "Produtos divulgados e atendidos diretamente pela J&D." },
  {
    n: "02",
    t: "Oportunidades de parceiros",
    d: "Condições disponibilizadas por empresas, fornecedores e cooperativas parceiras.",
  },
  {
    n: "03",
    t: "Atendimento antes da compra",
    d: "Confirmação de disponibilidade, quantidade, frete, faturamento e entrega.",
  },
];

function Loja() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Loja J&D"
        title="Produtos, insumos e oportunidades selecionadas para a rotina do campo."
        lead="Condições oferecidas pela J&D e por empresas, fornecedores e cooperativas parceiras, com identificação clara de cada responsável."
        ctaLabel="Consultar oportunidades"
      />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Como funciona
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em]">
            Informação clara sobre fornecedor, condição e contratação.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {comoFunciona.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.06}>
              <SpotlightCard className="h-full rounded-3xl border border-border bg-surface/30 p-8 backdrop-blur-xl">
                <span className="font-mono text-xs text-[var(--gold)]">{c.n}</span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{c.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{c.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2rem] border border-border bg-surface/30 backdrop-blur-xl lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex min-h-[24rem] items-center justify-center bg-background/60 p-6">
              <img
                src={siteMedia.store.brincos}
                alt="Oferta de brincos de identificação animal BASPAN / DATAMARS"
                className="max-h-[34rem] w-full rounded-2xl object-contain"
              />
            </div>
            <div className="p-8 sm:p-10">
              <span className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--gold)]">
                Oferta J&amp;D
              </span>
              <h2 className="mt-5 max-w-3xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.03em]">
                Brincos de identificação animal BASPAN / DATAMARS
              </h2>
              <p className="mt-5 max-w-2xl text-muted-foreground">
                Conjuntos de identificação para uso pecuário. Há condição unitária e disponibilidade
                de lote completo, sujeitas à confirmação.
              </p>
              <div className="mt-8 rounded-2xl border border-border bg-background/60 p-6">
                <h3 className="font-display text-lg font-semibold">Lote completo</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  6.400 conjuntos por R$ 16.000,00. Frete calculado conforme quantidade e local de
                  entrega.
                </p>
              </div>
              <a
                href="https://wa.me/5516997741402?text=Ol%C3%A1%21%20Vi%20na%20Loja%20J%26D%20a%20oferta%20dos%20brincos%20BASPAN%20%2F%20DATAMARS%20e%20gostaria%20de%20consultar%20a%20disponibilidade."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block rounded-full bg-[var(--lime)] px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                Consultar disponibilidade
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Ofertas em destaque
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em]">
            Insumos disponíveis agora no campo.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {[
            {
              src: siteMedia.store.bagaco,
              alt: "Oferta Quero Polpa — bagaço de laranja para nutrição animal",
              t: "Bagaço de laranja — Quero Polpa",
              d: "Fibra e energia para o rebanho, produto natural com resultados no cocho. Contato direto (12) 99197-6801.",
              href: "https://wa.me/5512991976801",
            },
            {
              src: siteMedia.store.esterco,
              alt: "Oferta de esterco bovino seco e curtido, R$ 100 a tonelada",
              t: "Esterco bovino — seco e curtido",
              d: "R$ 100 a tonelada, carregado na fazenda em Capela do Alto - SP. Ideal para adubação. Contato (16) 99774-1402.",
              href: "https://wa.me/5516997741402",
            },
          ].map((o, i) => (
            <Reveal key={o.t} delay={i * 0.06}>
              <SpotlightCard className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface/30 backdrop-blur-xl">
                <div className="overflow-hidden bg-background/60">
                  <img
                    src={o.src}
                    alt={o.alt}
                    loading="lazy"
                    className="max-h-[26rem] w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="font-display text-xl font-semibold tracking-tight">{o.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{o.d}</p>
                  <a
                    href={o.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block w-fit rounded-full border border-border px-6 py-3 text-sm font-semibold text-[var(--lime)] transition-colors hover:bg-secondary"
                  >
                    Falar sobre esta oferta →
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <div className="grid items-center gap-10 rounded-[2rem] border border-border bg-background/60 p-10 backdrop-blur-xl md:grid-cols-[1fr_auto]">
            <div>
              <span className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--gold)]">
                Oportunidade de parceiro
              </span>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em]">
                Nutrição animal e oportunidades comerciais
              </h2>
              <p className="mt-5 max-w-2xl text-muted-foreground">
                A J&amp;D aproxima propriedades e produtores de empresas parceiras que oferecem
                produtos úteis à rotina pecuária.
              </p>
              <p className="mt-5 max-w-2xl rounded-2xl border-l-2 border-[var(--lime)] bg-surface/30 p-5 text-sm text-muted-foreground">
                Preços, disponibilidade, qualidade, composição, carregamento, transporte,
                faturamento e entrega devem ser confirmados diretamente antes da contratação. A
                J&amp;D poderá receber comissão pela indicação ou negociação.
              </p>
            </div>
            <img
              src={siteMedia.store.lovaglio}
              alt="Logo M.R. Lovaglio Nutrição Animal"
              className="mx-auto h-40 w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
            />
          </div>
        </Reveal>
      </section>

      <Contato />
      <SiteFooter />
    </main>
  );
}
