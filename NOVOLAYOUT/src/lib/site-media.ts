/**
 * Mídias permanentes do site.
 *
 * Os arquivos ficam em `public/assets` para que o site não dependa dos
 * endereços privados `/__l5e/` usados apenas pela prévia do Lovable.
 */
export const siteMedia = {
  logo: "/logo.png",
  hero: {
    epe0033: "/assets/site/hero-epe0033.png",
    epe0051: "/assets/site/hero-epe0051.png",
    projetos: "/assets/site/hero-projetos.png",
    laboratorio: "/assets/site/hero-laboratorio.png",
  },
  portfolio: {
    epe0033: "/assets/epe0033/epe0033-reabilitacao-abril2023.webp",
    epe0051: "/assets/epe0051/epe0051-habilitacao-fazenda-felicidade.webp",
    projetos: "/assets/projetos/dra-daniele-projetos.webp",
    laboratorio: "/assets/laboratorio/dra-daniele-laboratorio.webp",
  },
  partners: {
    vp: "/assets/site/vp-logo.png",
    queroPolpa: "/assets/site/quero-logo.png",
    lovaglio: "/assets/site/lovaglio-logo.png",
    maxvet: "/assets/site/maxvet-logo.png",
    eta: "/assets/site/eta-logo.png",
    fenix: "/assets/site/fenix-logo.png",
  },
  store: {
    brincos: "/assets/loja/whatsapp-image-2026-07-29-at-18-41-32.webp",
    bagaco: "/assets/site/oferta-bagaco-laranja.jpg",
    esterco: "/assets/site/oferta-esterco-bovino.jpg",
    lovaglio: "/assets/site/lovaglio-logo.png",
  },
} as const;
