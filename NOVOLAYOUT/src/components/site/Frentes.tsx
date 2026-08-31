import { Building2, ClipboardCheck, FlaskConical, Route, Ruler, ScanBarcode } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";

const fronts = [
  {
    icon: Building2,
    t: "EPE e quarentena",
    d: "Avaliação, seleção, habilitação e adequação da estrutura de pré-embarque.",
    to: "/exportacao",
  },
  {
    icon: ClipboardCheck,
    t: "Responsabilidade técnica",
    d: "Planejamento sanitário e assistência veterinária conforme a operação.",
    to: "/responsabilidade-tecnica",
  },
  {
    icon: FlaskConical,
    t: "Exames e laboratório",
    d: "Coletas, resultados, prazos e suporte documental sem atrasos.",
    to: "/laboratorio",
  },
  {
    icon: Ruler,
    t: "Projetos e adequações",
    d: "Plantas, memoriais, fluxos e adequações oficiais das instalações.",
    to: "/projetos",
  },
  {
    icon: ScanBarcode,
    t: "Documentação e rastreabilidade",
    d: "Controles, registros, identificação dos lotes e dossiê técnico.",
    to: "/exportacao",
  },
  {
    icon: Route,
    t: "Planejamento operacional",
    d: "Cronogramas e integração do recebimento até o embarque.",
    to: "/planejamento-operacional",
  },
];

export function Frentes() {
  return (
    <section id="frentes" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
          Rede de soluções
        </span>
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
          Uma operação, seis frentes coordenadas.
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {fronts.map((f, i) => (
          <Reveal key={f.t} delay={i * 0.06}>
            <Link to={f.to} className="group block h-full" aria-label={`Conhecer ${f.t}`}>
              <SpotlightCard className="h-full p-8">
                <f.icon className="size-6 text-[var(--gold)]" strokeWidth={1.5} />
                <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">{f.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                <div className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-[var(--lime)]">
                  Conhecer esta frente
                  <span aria-hidden>→</span>
                </div>
                <div className="mt-4 h-px w-0 bg-[var(--lime)] transition-all duration-500 group-hover:w-full" />
              </SpotlightCard>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
