"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DatosEjemplo, MockupFrame } from "@/components/ui/MockupFrame";
import { EASE } from "@/lib/site";

const ASESORES = [
  { nombre: "Carla", lead: "Martina R.", msg: "¿Coordinamos la visita del sábado?" },
  { nombre: "Martín", lead: "Lucas M.", msg: "Entró uno similar a dos cuadras." },
  { nombre: "Lucía", lead: "Sofía G.", msg: "Te paso las 3 opciones nuevas." },
  { nombre: "Diego", lead: "Julián P.", msg: "¿La buscas para vivir o invertir?" },
];

const CONVERSACIONES = [
  { asesor: "Carla", lead: "Martina R.", estado: "Visita agendada" },
  { asesor: "Martín", lead: "Lucas M.", estado: "Lead reactivado" },
  { asesor: "Lucía", lead: "Sofía G.", estado: "Respondió la campaña" },
  { asesor: "Diego", lead: "Julián P.", estado: "Calificando" },
];

function Celular({ nombre, lead, msg }: { nombre: string; lead: string; msg: string }) {
  return (
    <div className="w-full rounded-[14px] border-[4px] border-[#0a1420] bg-[#ECE5DD] shadow-sifer">
      <div className="flex items-center gap-1.5 rounded-t-[10px] bg-[#075E54] px-2 py-1.5 text-white">
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#128C7E] text-[9px] font-bold">{nombre.slice(0, 1)}</span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[10.5px] font-semibold">{nombre} · asesor</span>
          <span className="block truncate text-[9px] text-white/75">con {lead}</span>
        </span>
      </div>
      <div className="space-y-1 p-1.5">
        <span className="block w-[85%] rounded-md rounded-tl-sm bg-white px-1.5 py-1 text-[9.5px] leading-snug text-[#111]">Hola, ¿sigue disponible?</span>
        <span className="ml-auto block w-[92%] rounded-md rounded-tr-sm bg-[#DCF8C6] px-1.5 py-1 text-[9.5px] leading-snug text-[#111]">
          <span className="flex items-center gap-1 text-[8.5px] font-semibold text-[#128C7E]">
            <Sparkles className="h-2.5 w-2.5" strokeWidth={2.5} />
            Agente de {nombre}
          </span>
          {msg}
        </span>
      </div>
    </div>
  );
}

type Linea = { x1: number; y1: number; x2: number; y2: number };

/**
 * Cuatro celulares (uno por asesor, con su agente) arriba; líneas que se dibujan hacia el panel
 * de la oficina abajo, donde van apareciendo las conversaciones. Una sola vez al entrar en pantalla.
 */
export function FranquiciasVisual({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const celulares = useRef<(HTMLDivElement | null)[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.3 });
  const reduced = !!useReducedMotion();
  const listo = visto || reduced;
  const [geo, setGeo] = useState<{ w: number; h: number; lineas: Linea[] }>({ w: 0, h: 0, lineas: [] });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      const r = el.getBoundingClientRect();
      const p = panel.current?.getBoundingClientRect();
      if (!p) return;
      const lineas = celulares.current.map((c, i) => {
        const cr = c!.getBoundingClientRect();
        return {
          x1: cr.left + cr.width / 2 - r.left,
          y1: cr.bottom - r.top,
          x2: p.left + p.width * (0.2 + i * 0.2) - r.left,
          y2: p.top - r.top,
        };
      });
      setGeo({ w: r.width, h: r.height, lineas });
    };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <MockupFrame
      className={className}
      label="Ejemplo: cuatro asesores, cada uno con su agente de IA en su WhatsApp, conectados a un panel de la oficina que muestra todas las conversaciones con leads."
    >
      <div ref={ref} className="relative">
        <svg viewBox={`0 0 ${geo.w || 1} ${geo.h || 1}`} className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block">
          {geo.lineas.map((l, i) => {
            const my = (l.y1 + l.y2) / 2;
            return (
              <m.path
                key={i}
                d={`M ${l.x1} ${l.y1} C ${l.x1} ${my}, ${l.x2} ${my}, ${l.x2} ${l.y2}`}
                fill="none"
                stroke="#2762EA"
                strokeWidth="2"
                strokeLinecap="round"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: listo ? 1 : 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.1 }}
              />
            );
          })}
        </svg>

        <div className="relative grid grid-cols-2 gap-3 sm:grid-cols-4">
          {ASESORES.map((a, i) => (
            <div
              key={a.nombre}
              ref={(el) => {
                celulares.current[i] = el;
              }}
            >
              <Celular {...a} />
            </div>
          ))}
        </div>

        <div ref={panel} className="relative mt-14 rounded-[16px] border border-texto/10 bg-white p-4 shadow-sifer">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-display text-[14px] font-bold text-texto">
              <LayoutDashboard className="h-4 w-4 text-azul" strokeWidth={2} />
              Panel de la oficina
            </span>
            <DatosEjemplo />
          </div>
          <p className="text-[12px] text-gris">Todas las conversaciones con leads</p>
          <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
            {CONVERSACIONES.map((c, i) => (
              <m.li
                key={c.lead}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={listo ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.35, ease: EASE, delay: 0.7 + i * 0.12 }}
                className="flex items-center justify-between gap-2 rounded-[10px] bg-hueso px-3 py-2"
              >
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-[12.5px] font-semibold text-texto">{c.lead}</span>
                  <span className="block text-[11px] text-gris">Asesor: {c.asesor}</span>
                </span>
                <span className="shrink-0 rounded-md bg-azul/10 px-2 py-1 text-[10.5px] font-semibold text-azul">{c.estado}</span>
              </m.li>
            ))}
          </ul>
        </div>
      </div>
    </MockupFrame>
  );
}
