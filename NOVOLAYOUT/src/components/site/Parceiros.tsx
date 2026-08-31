import { siteMedia } from "@/lib/site-media";
import { Reveal } from "./Reveal";

const parceiros = [
  { src: siteMedia.partners.vp, name: "VP Segurança", href: "https://segurancavp.com.br/" },
  {
    src: siteMedia.partners.queroPolpa,
    name: "Quero Polpa Nutrição Animal",
    href: "https://www.instagram.com/_queropolpa_/",
  },
  {
    src: siteMedia.partners.lovaglio,
    name: "M.R. Lovaglio Nutrição Animal",
    href: "https://www.instagram.com/murilolovaglio.agro/",
  },
  { src: siteMedia.partners.maxvet, name: "MaxVet", href: "/laboratorio" },
  { src: siteMedia.partners.eta, name: "ETA Engenharia", href: "" },
  { src: siteMedia.partners.fenix, name: "Fenix Agro Brasil", href: "" },
];

export function Parceiros() {
  return (
    <section id="parceiros" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--lime)]">
          Parceiros
        </span>
        <h2 className="mt-6 max-w-3xl font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
          Rede de parceiros que sustenta cada operação.
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border/60 md:grid-cols-4">
        {parceiros.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <a
              href={p.href || "https://wa.me/5516997741402"}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Acessar ${p.name}`}
              className="group flex h-full min-h-52 flex-col items-center justify-center gap-4 bg-background/60 p-8 backdrop-blur-xl transition-colors hover:bg-secondary/40"
            >
              <div className="flex h-28 w-full items-center justify-center px-2 transition-transform duration-500 group-hover:scale-105">
                <img
                  src={p.src}
                  alt={`Logo ${p.name}`}
                  loading="lazy"
                  className="max-h-28 max-w-full object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
                />
              </div>

              <span className="text-center text-xs uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-foreground">
                {p.name}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[var(--lime)] opacity-0 transition-opacity group-hover:opacity-100">
                Visitar →
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
