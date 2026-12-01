"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DatosEjemplo, MockupFrame } from "@/components/ui/MockupFrame";
import { cn } from "@/components/ui/cn";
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

// Líneas (desktop): de cada celular al panel central. Puntos en % del contenedor [x1, y1, x2, y2].
const LINEAS: [number, number, number, number][] = [
  [21, 26, 37, 40],
  [21, 74, 37, 60],
  [79, 26, 63, 40],
  [79, 74, 63, 60],
];

function curva([x1, y1, x2, y2]: [number, number, number, number], w: number, h: number) {
  const ax = (x1 / 100) * w, ay = (y1 / 100) * h, bx = (x2 / 100) * w, by = (y2 / 100) * h;
  const mx = (ax + bx) / 2;
  return `M ${ax} ${ay} C ${mx} ${ay}, ${mx} ${by}, ${bx} ${by}`;
}

function Celular({ nombre, lead, msg }: { nombre: string; lead: string; msg: string }) {
  return (
    <div className="w-full max-w-[200px] rounded-[18px] border-[5px] border-[#0a1420] bg-[#ECE5DD] shadow-sifer">
      <div className="flex items-center gap-2 rounded-t-[12px] bg-[#075E54] px-2.5 py-2 text-white">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[#128C7E] text-[10px] font-bold">{nombre.slice(0, 1)}</span>
        <span className="leading-tight">
          <span className="block text-[11.5px] font-semibold">WhatsApp de {nombre}</span>
          <span className="block text-[9.5px] text-white/75">con {lead}</span>
        </span>
      </div>
      <div className="space-y-1.5 p-2">
        <span className="block w-[80%] rounded-md rounded-tl-sm bg-white px-2 py-1 text-[10.5px] text-[#111]">Hola, ¿sigue disponible?</span>
        <span className="ml-auto block w-[88%] rounded-md rounded-tr-sm bg-[#DCF8C6] px-2 py-1 text-[10.5px] text-[#111]">
          <span className="flex items-center gap-1 text-[9px] font-semibold text-[#128C7E]">
            <Sparkles className="h-2.5 w-2.5" strokeWidth={2.5} />
            Agente de {nombre}
          </span>
          {msg}
        </span>
      </div>
    </div>
  );
}

export function FranquiciasVisual({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.3 });
  const reduced = !!useReducedMotion();
  const listo = visto || reduced;
  const [tam, setTam] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setTam({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <MockupFrame
      className={className}
      label="Ejemplo: cuatro asesores, cada uno con su agente de IA en su WhatsApp, y un panel central de la oficina que muestra todas las conversaciones con leads."
    >
      <div ref={ref} className="relative">
        {/* Líneas hacia el panel (desktop) */}
        <svg viewBox={`0 0 ${tam.w || 1} ${tam.h || 1}`} className="absolute inset-0 hidden h-full w-full lg:block">
          {tam.w > 0 && LINEAS.map((l, i) => (
            <m.path
              key={i}
              d={curva(l, tam.w, tam.h)}
              fill="none"
              stroke="#2762EA"
              strokeWidth="2"
              strokeLinecap="round"
              initial={reduced ? false : { pathLength: 0 }}
              animate={{ pathLength: listo ? 1 : 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.1 }}
            />
          ))}
        </svg>

        <div className="relative grid items-center gap-6 lg:grid-cols-[1fr_1.4fr_1fr] lg:gap-10">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-10">
            {ASESORES.slice(0, 2).map((a) => (
              <div key={a.nombre} className="flex justify-center lg:justify-start">
                <Celular {...a} />
              </div>
            ))}
          </div>

          <div className="order-last rounded-[16px] border border-texto/10 bg-white p-4 shadow-sifer lg:order-none md:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-display text-[14px] font-bold text-texto">
                <LayoutDashboard className="h-4 w-4 text-azul" strokeWidth={2} />
                Panel de la oficina
              </span>
              <DatosEjemplo />
            </div>
            <p className="text-[12.5px] text-gris">Todas las conversaciones con leads</p>
            <ul className="mt-3 space-y-2">
              {CONVERSACIONES.map((c, i) => (
                <m.li
                  key={c.lead}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={listo ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.35, ease: EASE, delay: 0.7 + i * 0.12 }}
                  className="flex items-center justify-between gap-2 rounded-[10px] bg-hueso px-3 py-2.5"
                >
                  <span className="leading-tight">
                    <span className="block text-[13px] font-semibold text-texto">{c.lead}</span>
                    <span className="block text-[11.5px] text-gris">Asesor: {c.asesor}</span>
                  </span>
                  <span className={cn("shrink-0 rounded-md bg-azul/10 px-2 py-1 text-[11px] font-semibold text-azul")}>{c.estado}</span>
                </m.li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-10">
            {ASESORES.slice(2).map((a) => (
              <div key={a.nombre} className="flex justify-center lg:justify-end">
                <Celular {...a} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}
