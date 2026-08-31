import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteMedia } from "@/lib/site-media";

/** Coloque o arquivo do vídeo em public/intro.mp4 para ativar a abertura. */
export const INTRO_VIDEO_SRC = "/intro.mp4";

export function IntroVideo() {
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("jd-intro-visto")) return;
    setOpen(true);
  }, []);

  const close = () => {
    sessionStorage.setItem("jd-intro-visto", "1");
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="intro"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
        >
          <video
            ref={videoRef}
            src={INTRO_VIDEO_SRC}
            autoPlay
            muted
            playsInline
            onEnded={close}
            onError={close}
            className="absolute inset-0 size-full object-cover opacity-70"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background/90" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative flex flex-col items-center gap-6 px-6 text-center"
          >
            <img
              src={siteMedia.logo}
              alt="J&D Serviços Veterinários"
              width={120}
              height={120}
              className="size-28 object-contain drop-shadow-[0_0_40px_rgba(0,0,0,0.5)]"
            />
            <h1 className="font-display text-[clamp(1.8rem,5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              J&amp;D Serviços Veterinários
            </h1>
            <p className="max-w-md text-sm text-muted-foreground">
              Da propriedade ao embarque: suporte técnico especializado para exportação de animais
              vivos.
            </p>
            <button
              onClick={close}
              className="rounded-full bg-[var(--lime)] px-7 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95"
            >
              Ir para o site
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
