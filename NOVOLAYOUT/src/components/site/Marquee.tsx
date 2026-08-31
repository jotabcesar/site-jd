const items = [
  "Habilitação de EPE",
  "Quarentena",
  "Responsabilidade técnica",
  "Exames laboratoriais",
  "Projetos e adequações",
  "Rastreabilidade",
  "Logística de embarque",
  "Defesas SEFAZ",
];

export function Marquee() {
  return (
    <div className="relative border-y border-border bg-surface/30 py-5">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {[...items, ...items].map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-xl font-medium tracking-tight text-muted-foreground"
          >
            {t}
            <span className="size-1.5 rounded-full bg-[var(--gold)]" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
