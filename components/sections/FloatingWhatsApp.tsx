"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { EASE } from "@/lib/site";

/**
 * Botón flotante solo en mobile. Aparece después del hero y se esconde cuando
 * hay otros CTA en pantalla (calculadora, precios, cierre, footer) para no taparlos.
 */
export function FloatingWhatsApp() {
  const [pasoHero, setPasoHero] = useState(false);
  const [tapa, setTapa] = useState<Record<string, boolean>>({});
  const reduced = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById("inicio");
    const ocultar = ["calculadora", "precios", "piloto", "contacto", "footer"]
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const ioHero = new IntersectionObserver(([e]) => setPasoHero(!e.isIntersecting), { threshold: 0 });
    if (hero) ioHero.observe(hero);

    const ioOcultar = new IntersectionObserver(
      (entries) =>
        setTapa((prev) => {
          const next = { ...prev };
          entries.forEach((e) => (next[e.target.id] = e.isIntersecting));
          return next;
        }),
      { threshold: 0 },
    );
    ocultar.forEach((el) => ioOcultar.observe(el));

    return () => {
      ioHero.disconnect();
      ioOcultar.disconnect();
    };
  }, []);

  const visible = pasoHero && !Object.values(tapa).some(Boolean);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: 24 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="fixed inset-x-4 bottom-4 z-40 md:hidden"
        >
          <WhatsAppButton mensaje="A" origen="flotante" label="Agenda una demo" className="w-full" />
        </m.div>
      )}
    </AnimatePresence>
  );
}
