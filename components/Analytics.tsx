"use client";

import { useEffect } from "react";
import { loadAnalytics, track } from "@/lib/analytics";

/** Carga Pixel/GA4 con la primera interacción y mide scroll al 75%. */
export function Analytics() {
  useEffect(() => {
    const eventos = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const cargar = () => {
      loadAnalytics();
      eventos.forEach((ev) => window.removeEventListener(ev, cargar));
    };
    eventos.forEach((ev) => window.addEventListener(ev, cargar, { passive: true, once: true }));

    let medido = false;
    const onScroll = () => {
      if (medido) return;
      const h = document.documentElement;
      const pct = (h.scrollTop + window.innerHeight) / h.scrollHeight;
      if (pct >= 0.75) {
        medido = true;
        track("scroll_75");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      eventos.forEach((ev) => window.removeEventListener(ev, cargar));
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
