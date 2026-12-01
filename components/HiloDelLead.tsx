"use client";

import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type P = { x: number; y: number };
type Geo = { w: number; h: number; puntos: P[]; acumulado: number[]; total: number };

/**
 * "El hilo del lead": una línea azul que recorre la página como el camino de un lead.
 * Nace en la tarjeta del hero (data-hilo="inicio"), pasa por los 5 pasos de "Cómo funciona"
 * (data-hilo="paso") y termina en el panel del broker (data-hilo="fin").
 *
 * Se dibuja con el scroll y lo dibujado queda (no se borra al subir).
 * Los tramos horizontales caen en el padding de las secciones, para no cruzar texto;
 * los verticales van por el margen derecho (desktop) o izquierdo (mobile).
 * Con movimiento reducido se ve completa desde el principio.
 */
export function HiloDelLead() {
  const svgRef = useRef<SVGSVGElement>(null);
  const reduced = !!useReducedMotion();
  const [geo, setGeo] = useState<Geo | null>(null);
  const [dibujado, setDibujado] = useState(0);
  const maxRef = useRef(0);

  const medir = useCallback(() => {
    const svg = svgRef.current;
    const root = svg?.parentElement;
    if (!svg || !root) return;
    const inicio = root.querySelector<HTMLElement>('[data-hilo="inicio"]');
    const pasos = Array.from(root.querySelectorAll<HTMLElement>('[data-hilo="paso"]'));
    const fin = root.querySelector<HTMLElement>('[data-hilo="fin"]');
    if (!inicio || pasos.length === 0 || !fin) return;

    const rr = root.getBoundingClientRect();
    const centro = (el: Element): P => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - rr.left, y: r.top + r.height / 2 - rr.top };
    };
    const seccion = (el: Element) => {
      const s = el.closest("section")!.getBoundingClientRect();
      return { top: s.top - rr.top, bottom: s.bottom - rr.top };
    };

    const w = root.clientWidth;
    const h = root.scrollHeight;
    const desktop = w >= 1024;
    const contenedor = Math.min(1200, w);
    const margen = desktop ? Math.min(w - 18, (w + contenedor) / 2 + 28) : 10;

    const a = centro(inicio);
    const ps = pasos.map(centro);
    const finR = fin.getBoundingClientRect();
    const f: P = { x: finR.left + finR.width / 2 - rr.left, y: finR.top - rr.top };

    // Sale de la tarjeta del hero y dobla enseguida hacia el margen, antes de la franja de datos
    const yHero = a.y + 26;
    const secPasos = seccion(pasos[0]);
    const yEntrada = Math.max(secPasos.top + 24, ps[0].y - 56);
    const ySalida = secPasos.bottom - 36;
    const yPanel = f.y - 16;
    const xPasos = ps[0].x;

    const puntos: P[] = [
      a,
      { x: a.x, y: yHero },
      { x: margen, y: yHero },
      { x: margen, y: yEntrada },
      { x: xPasos, y: yEntrada },
      ...ps.map((p) => ({ x: xPasos, y: p.y })),
      { x: xPasos, y: ySalida },
      { x: margen, y: ySalida },
      { x: margen, y: yPanel },
      { x: f.x, y: yPanel },
      f,
    ];

    const acumulado = [0];
    for (let i = 1; i < puntos.length; i++) {
      acumulado.push(acumulado[i - 1] + Math.hypot(puntos[i].x - puntos[i - 1].x, puntos[i].y - puntos[i - 1].y));
    }
    setGeo({ w, h, puntos, acumulado, total: acumulado[acumulado.length - 1] });
  }, []);

  // Medir al cargar, al cambiar el tamaño y cuando cambia el alto de la página
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    let idle = 0;
    const arrancar = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle = ric(() => medir(), { timeout: 2000 });
    };
    if (document.readyState === "complete") arrancar();
    else window.addEventListener("load", arrancar, { once: true });
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(medir, 120);
    });
    ro.observe(document.body);
    return () => {
      clearTimeout(t);
      window.cancelIdleCallback?.(idle);
      window.removeEventListener("load", arrancar);
      ro.disconnect();
    };
  }, [medir]);

  // Avanzar con el scroll: la punta sigue a una línea al 70 % de la pantalla
  useEffect(() => {
    if (!geo || reduced) return;
    let raf = 0;
    const calcular = () => {
      raf = 0;
      const root = svgRef.current?.parentElement;
      if (!root) return;
      const tipY = window.innerHeight * 0.7 - root.getBoundingClientRect().top;
      let largo = 0;
      const { puntos, acumulado } = geo;
      for (let i = 1; i < puntos.length; i++) {
        const p0 = puntos[i - 1];
        const p1 = puntos[i];
        if (p1.y <= tipY) {
          largo = acumulado[i];
          continue;
        }
        if (p0.y < tipY && p1.y > p0.y) largo = acumulado[i - 1] + (tipY - p0.y);
        break;
      }
      if (largo > maxRef.current + 0.5) {
        maxRef.current = largo;
        setDibujado(largo);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calcular);
    };
    calcular();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [geo, reduced]);

  const largo = geo && reduced ? geo.total : dibujado;
  const d = geo ? geo.puntos.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") : "";
  const punta = geo ? puntoEn(geo, largo) : null;

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-[5]"
      width={geo?.w ?? 0}
      height={geo?.h ?? 0}
      style={{ overflow: "visible" }}
    >
      {geo && (
        <>
          <path d={d} fill="none" stroke="#4A7EF5" strokeOpacity="0.14" strokeWidth="1.5" strokeLinejoin="round" />
          <path
            d={d}
            fill="none"
            stroke="#2762EA"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={geo.total}
            strokeDashoffset={geo.total - largo}
          />
          {punta && largo > 0 && largo < geo.total - 1 && (
            <>
              <circle cx={punta.x} cy={punta.y} r="9" fill="#2762EA" fillOpacity="0.18" />
              <circle cx={punta.x} cy={punta.y} r="3.5" fill="#4A7EF5" />
            </>
          )}
        </>
      )}
    </svg>
  );
}

function puntoEn(geo: Geo, largo: number): P | null {
  const { puntos, acumulado } = geo;
  for (let i = 1; i < puntos.length; i++) {
    if (acumulado[i] >= largo) {
      const seg = acumulado[i] - acumulado[i - 1] || 1;
      const t = (largo - acumulado[i - 1]) / seg;
      return { x: puntos[i - 1].x + (puntos[i].x - puntos[i - 1].x) * t, y: puntos[i - 1].y + (puntos[i].y - puntos[i - 1].y) * t };
    }
  }
  return puntos[puntos.length - 1];
}
