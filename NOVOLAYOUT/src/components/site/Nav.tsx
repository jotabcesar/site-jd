import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "@tanstack/react-router";

const links = [
  { label: "Exportação", to: "/exportacao" },
  { label: "Projetos", to: "/projetos" },
  { label: "Controle ambiental", to: "/controle-ambiental" },
  { label: "Defesas SEFAZ", to: "/sefaz" },
  { label: "Laboratório", to: "/laboratorio" },
  { label: "Loja", to: "/loja" },
  { label: "Conteúdos", to: "/conteudos" },
  { label: "International", to: "/international" },
] as const;

export function Nav() {
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 200], [0, 18]);
  const bg = useTransform(scrollY, [0, 200], [0, 0.7]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <motion.div
        style={{
          backdropFilter: useTransform(blur, (b) => `blur(${b}px)`),
          backgroundColor: useTransform(
            bg,
            (o) => `color-mix(in oklab, var(--background) ${o * 100}%, transparent)`,
          ),
        }}
        className="border-b border-transparent"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/logo.png"
              alt="J&D Serviços Veterinários"
              width={44}
              height={44}
              className="size-11 rounded-full object-contain transition-transform duration-500 group-hover:rotate-12"
            />
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              J&amp;D Serviços Veterinários
            </span>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-border bg-surface/40 p-1 backdrop-blur-xl xl:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: true }}
                activeProps={{ className: "bg-secondary text-foreground" }}
                className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <a
            href="https://wa.me/5516997741402"
            className="group relative overflow-hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            <span className="relative z-10">Falar com a J&amp;D</span>
            <span className="absolute inset-0 translate-y-full bg-[var(--lime)] transition-transform duration-300 group-hover:translate-y-0" />
          </a>
        </nav>

        <div className="flex gap-1 overflow-x-auto px-6 pb-3 xl:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "bg-secondary text-foreground" }}
              className="shrink-0 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.header>
  );
}
