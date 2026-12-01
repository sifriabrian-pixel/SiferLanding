"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { AlertTriangle, CalendarCheck, Clock, Inbox, Moon, UserX, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { DatosEjemplo, MockupFrame } from "@/components/ui/MockupFrame";
import { cn } from "@/components/ui/cn";
import { EASE } from "@/lib/site";

// Datos de ejemplo, coherentes entre sí: 128 leads atendidos, 31 visitas (suma de asesores), 3 sin tomar.
const METRICAS: { icono: LucideIcon; valor: number; sufijo?: string; etiqueta: string; alerta?: boolean }[] = [
  { icono: Inbox, valor: 128, etiqueta: "Leads atendidos" },
  { icono: Clock, valor: 97, sufijo: "%", etiqueta: "Respondidos en menos de 1 min" },
  { icono: CalendarCheck, valor: 31, etiqueta: "Visitas agendadas" },
  { icono: UserX, valor: 3, etiqueta: "Leads sin tomar", alerta: true },
  { icono: Moon, valor: 41, sufijo: "%", etiqueta: "Atendidos fuera de horario" },
];

const ASESORES = [
  { nombre: "Carla", visitas: 11 },
  { nombre: "Martín", visitas: 4 },
  { nombre: "Lucía", visitas: 8 },
  { nombre: "Diego", visitas: 5 },
  { nombre: "Paula", visitas: 3 },
];

const ORIGENES = [
  { nombre: "Zonaprop", leads: 52 },
  { nombre: "Tokko", leads: 34 },
  { nombre: "Mercado Libre", leads: 23 },
  { nombre: "WhatsApp directo", leads: 19 },
];

const ALERTAS = ["3 leads sin tomar hace más de 2 horas", "Martín tiene 8 leads derivados sin visita esta semana"];

export function PanelBroker({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.25 });
  const reduced = !!useReducedMotion();
  const listo = visto || reduced;
  const maxVisitas = Math.max(...ASESORES.map((a) => a.visitas));

  return (
    <MockupFrame
      className={className}
      label="Ejemplo del panel del broker con datos de ejemplo: 128 leads atendidos, 97 % respondidos en menos de un minuto, 31 visitas agendadas, 3 leads sin tomar, 41 % atendidos fuera de horario, visitas por asesor, origen de los leads y dos alertas."
    >
      <div ref={ref} className="rounded-[20px] border border-white/10 bg-navy-mid p-4 shadow-[0_24px_64px_rgba(0,0,0,.4)] md:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[16px] font-bold text-white">Panel de la oficina</span>
            <span className="text-[13px] text-white/50">· esta semana</span>
          </div>
          <DatosEjemplo dark />
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {METRICAS.map((mt, i) => {
            const Icon = mt.icono;
            return (
              <div key={mt.etiqueta} className={cn("rounded-[12px] bg-white/[0.05] p-3", i === 4 && "col-span-2 md:col-span-1")}>
                <Icon className={cn("h-4 w-4", mt.alerta ? "text-amber-400" : "text-azul-claro")} strokeWidth={2} />
                <p className={cn("mt-1.5 font-display text-[22px] font-extrabold leading-none md:text-[24px]", mt.alerta ? "text-amber-400" : "text-white")}>
                  <CountUp valor={mt.valor} sufijo={mt.sufijo} className="tabular" />
                </p>
                <p className="mt-1 text-[12px] leading-snug text-white/60">{mt.etiqueta}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-3 grid gap-3 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-[12px] bg-white/[0.05] p-4">
            <p className="text-[13.5px] font-semibold text-white">Visitas agendadas por asesor</p>
            <ul className="mt-3 space-y-2">
              {ASESORES.map((a, i) => (
                <li key={a.nombre} className="grid grid-cols-[64px_1fr_28px] items-center gap-3 text-[13px]">
                  <span className="text-white/70">{a.nombre}</span>
                  <span className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <m.span
                      className="block h-full origin-left rounded-full bg-azul"
                      style={{ width: `${(a.visitas / maxVisitas) * 100}%` }}
                      initial={reduced ? false : { scaleX: 0 }}
                      animate={{ scaleX: listo ? 1 : 0 }}
                      transition={{ duration: 0.55, ease: EASE, delay: 0.15 + i * 0.08 }}
                    />
                  </span>
                  <span className="tabular text-right font-semibold text-white">{a.visitas}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[12px] bg-white/[0.05] p-4">
            <p className="text-[13.5px] font-semibold text-white">De dónde vino</p>
            <ul className="mt-2 divide-y divide-white/[0.06]">
              {ORIGENES.map((o) => (
                <li key={o.nombre} className="flex items-center justify-between py-1.5 text-[13px]">
                  <span className="text-white/70">{o.nombre}</span>
                  <span className="tabular font-semibold text-white">{o.leads} leads</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mt-3 grid gap-2 lg:grid-cols-2">
          {ALERTAS.map((a, i) => (
            <m.li
              key={a}
              initial={reduced ? false : { opacity: 0, x: -10 }}
              animate={listo ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
              transition={{ duration: 0.4, ease: EASE, delay: 0.9 + i * 0.6 }}
              className="flex items-center gap-2.5 rounded-[10px] border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-[13px] font-medium text-amber-200"
            >
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" strokeWidth={2} />
              {a}
            </m.li>
          ))}
        </ul>
      </div>
    </MockupFrame>
  );
}
