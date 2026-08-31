import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { AVISO_EDUCATIVO, getArtigo } from "@/content/artigos";

export const Route = createFileRoute("/conteudos/$slug")({
  loader: ({ params }) => {
    const artigo = getArtigo(params.slug);
    if (!artigo) throw notFound();
    return { artigo };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Conteúdo indisponível — J&D" }, { name: "robots", content: "noindex" }],
      };
    }
    const { artigo } = loaderData;
    return {
      meta: [
        { title: `${artigo.titulo} — J&D Serviços Veterinários` },
        { name: "description", content: artigo.resumo },
        { property: "og:title", content: artigo.titulo },
        { property: "og:description", content: artigo.resumo },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: ArtigoNaoEncontrado,
  component: ArtigoPage,
});

function ArtigoNaoEncontrado() {
  return (
    <main className="relative">
      <Nav />
      <section className="mx-auto max-w-3xl px-6 pb-32 pt-44 text-center">
        <h1 className="font-display text-4xl font-semibold">Conteúdo não encontrado</h1>
        <Link
          to="/conteudos"
          className="mt-8 inline-block text-sm font-semibold text-[var(--lime)]"
        >
          ← Voltar aos conteúdos
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}

function ArtigoPage() {
  const { artigo } = Route.useLoaderData();

  return (
    <main className="relative">
      <Nav />

      <section className="relative overflow-hidden pb-16 pt-44 grain">
        <div className="pointer-events-none absolute -left-40 top-0 size-[34rem] rounded-full bg-[var(--primary)]/25 blur-[150px] animate-float-slow" />
        <div className="pointer-events-none absolute -right-32 bottom-0 size-[30rem] rounded-full bg-[var(--gold)]/20 blur-[150px] animate-float-slow [animation-delay:-6s]" />
        <div className="relative mx-auto max-w-4xl px-6">
          <Link
            to="/conteudos"
            className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]"
          >
            ← Conteúdos
          </Link>
          <h1 className="mt-8 font-display text-[clamp(2.1rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            {artigo.titulo}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{artigo.resumo}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
            <span className="rounded-full border border-border px-3 py-1 text-[var(--gold)]">
              {artigo.tag}
            </span>
            <span>Equipe técnica J&amp;D</span>
            <span>·</span>
            <span>{artigo.publicado}</span>
            <span>·</span>
            <span>{artigo.leitura} de leitura</span>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 pb-24">
        <p className="rounded-2xl border-l-2 border-[var(--lime)] bg-surface/30 p-6 text-sm text-muted-foreground">
          {AVISO_EDUCATIVO}
        </p>

        <div className="mt-14 space-y-12">
          {artigo.secoes.map((s, i) => (
            <Reveal key={s.h} delay={i * 0.04}>
              <section className="rounded-3xl border border-border bg-surface/20 p-8 backdrop-blur-xl">
                <span className="font-mono text-xs text-[var(--gold)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight">{s.h}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{s.p}</p>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 rounded-3xl border border-border bg-background/60 p-8 backdrop-blur-xl">
            <h2 className="font-display text-xl font-semibold">Referências</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {artigo.referencias.map((r) => (
                <li key={r}>· {r}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 rounded-3xl border border-border bg-surface/30 p-10 text-center backdrop-blur-xl">
            <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.03em]">
              Precisa de apoio técnico na sua operação?
            </h2>
            <a
              href="https://wa.me/5516997741402"
              className="mt-8 inline-block rounded-full bg-[var(--lime)] px-8 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Falar com a J&amp;D
            </a>
          </div>
        </Reveal>
      </article>

      <SiteFooter />
    </main>
  );
}
