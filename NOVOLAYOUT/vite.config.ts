// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: false,
  tanstackStart: {
    // Generate HTML for every public route so the GitHub Pages deployment
    // keeps direct links, SEO metadata, and refreshes working without a
    // Node/Nitro server.
    pages: [
      "/",
      "/exportacao",
      "/projetos",
      "/controle-ambiental",
      "/sefaz",
      "/laboratorio",
      "/loja",
      "/international",
      "/planejamento-operacional",
      "/responsabilidade-tecnica",
      "/experiencia-epe0033",
      "/experiencia-epe0051",
      "/conteudos",
      "/conteudos/quarentena-bovinos-exportacao",
      "/conteudos/o-que-e-epe-etapas",
      "/conteudos/documentacao-sanitaria-exportacao-animais",
      "/conteudos/rastreabilidade-fiscal-sanitaria-aduaneira",
      "/conteudos/quando-solicitar-exames-laboratoriais-pets",
      "/conteudos/exames-comuns-bovinos-equinos",
      "/conteudos/preparo-animais-coleta-laboratorial",
      "/conteudos/cuidados-veterinarios-antes-transporte",
    ].map((path) => ({ path, prerender: { enabled: true } })),
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
