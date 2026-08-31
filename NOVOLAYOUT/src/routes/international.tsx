import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { PageHero } from "@/components/site/PageHero";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { siteMedia } from "@/lib/site-media";

export const Route = createFileRoute("/international")({
  head: () => ({
    meta: [
      { title: "International Services | J&D Veterinary Services" },
      {
        name: "description",
        content:
          "Local technical coordination in Brazil for structured and traceable live animal export operations: EPE, sanitary planning, documentation and logistics.",
      },
      { property: "og:title", content: "International Services | J&D Veterinary Services" },
      {
        property: "og:description",
        content: "Local technical coordination for structured and traceable operations in Brazil.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: International,
});

const services = [
  {
    t: "Pre-export establishments",
    d: "Assessment, licensing support, preparation and maintenance of EPE structures.",
  },
  {
    t: "Veterinary and sanitary planning",
    d: "Quarantine routines, animal health, welfare, sampling and traceability.",
  },
  {
    t: "Documentation and coordination",
    d: "Schedules, responsibilities, records and communication between participants.",
  },
  {
    t: "Operational follow-up",
    d: "Support from animal reception and accommodation through loading preparation.",
  },
  {
    t: "Laboratory support",
    d: "Sample collection planning and coordination with qualified veterinary laboratories.",
  },
  {
    t: "Nationwide project assessment",
    d: "Projects evaluated according to location, complexity, schedule and required scope.",
  },
];

function International() {
  return (
    <main className="relative">
      <Nav />
      <PageHero
        eyebrow="Live animal exports from Brazil"
        title="Local technical coordination for structured and traceable operations."
        lead="J&D supports producers, exporters, buyers and pre-export establishments with veterinary, sanitary, documentary and operational planning in Brazil."
        ctaLabel="Present your project"
        image={siteMedia.portfolio.epe0033}
      />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
            Integrated services
          </span>
          <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.03em]">
            From technical feasibility to shipment preparation.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.05}>
              <SpotlightCard className="h-full rounded-3xl border border-border bg-surface/30 p-8 backdrop-blur-xl">
                <h3 className="font-display text-xl font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{s.d}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <div className="grid items-center gap-10 rounded-[2rem] border border-border bg-surface/30 p-10 backdrop-blur-xl md:grid-cols-2">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
                Important clarification
              </span>
              <h2 className="mt-5 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold tracking-[-0.03em]">
                A technical support company, not the buyer or exporter.
              </h2>
              <p className="mt-5 text-muted-foreground">
                J&amp;D does not purchase or export animals and does not replace government
                authorities, exporters, carriers, customs representatives or laboratories. Each
                participant remains responsible for its legal duties.
              </p>
            </div>
            <img
              src={siteMedia.portfolio.epe0033}
              alt="Pre-export establishment coordinated by J&D in Brazil"
              loading="lazy"
              className="h-80 w-full rounded-3xl object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-28 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Planning a live animal operation in Brazil?
          </h2>
          <p className="mt-6 text-muted-foreground">
            Share the intended destination, estimated number of animals, available structure and
            expected schedule.
          </p>
          <a
            href="https://wa.me/5516997741402"
            className="mt-10 inline-block rounded-full bg-[var(--lime)] px-10 py-5 text-base font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Contact J&amp;D
          </a>
        </Reveal>
      </section>

      <SiteFooter />
    </main>
  );
}
