import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
        <span>J&amp;D Serviços Veterinários Ltda. — CNPJ 48.906.029/0001-63</span>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/exportacao" className="hover:text-foreground">
            Exportação
          </Link>
          <Link to="/responsabilidade-tecnica" className="hover:text-foreground">
            Responsabilidade técnica
          </Link>
          <Link to="/projetos" className="hover:text-foreground">
            Projetos
          </Link>
          <Link to="/controle-ambiental" className="hover:text-foreground">
            Controle ambiental
          </Link>
          <Link to="/sefaz" className="hover:text-foreground">
            Defesas SEFAZ
          </Link>
          <Link to="/laboratorio" className="hover:text-foreground">
            Laboratório
          </Link>
          <Link to="/loja" className="hover:text-foreground">
            Loja
          </Link>
          <Link to="/conteudos" className="hover:text-foreground">
            Conteúdos
          </Link>
          <Link to="/international" className="hover:text-foreground">
            International
          </Link>
        </div>
      </div>
    </footer>
  );
}
