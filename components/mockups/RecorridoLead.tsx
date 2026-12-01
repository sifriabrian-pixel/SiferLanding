"use client";

import { m, useReducedMotion } from "framer-motion";
import { CalendarCheck, FileText, MessageCircle, RotateCcw, ShieldCheck, UserCheck, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { DatosEjemplo, MockupFrame } from "@/components/ui/MockupFrame";
import { cn } from "@/components/ui/cn";
import { EASE } from "@/lib/site";

type Evento = { hora: string; titulo: string; icono: LucideIcon; detalle: React.ReactNode };

const EVENTOS: Evento[] = [
  {
    hora: "22:14",
    titulo: "Formulario en Zonaprop",
    icono: FileText,
    detalle: <span className="italic text-white/70">Martina R. — Depto 2 dorm. en Núñez</span>,
  },
  {
    hora: "22:14:38",
    titulo: "Sifer le escribe por WhatsApp",
    icono: MessageCircle,
    detalle: (
      <span className="block rounded-[10px] rounded-tl-[3px] bg-[#DCF8C6] px-3 py-2 text-[13px] leading-snug text-[#111]">
        Hola Martina, soy Valeria de Grupo Norte Propiedades. Vi que consultaste por el depto en Núñez…
      </span>
    ),
  },
  {
    hora: "22:19",
    titulo: "Visita agendada",
    icono: CalendarCheck,
    detalle: <span className="italic text-white/70">Sábado 11:00</span>,
  },
  {
    hora: "22:19",
    titulo: "Pasado a Carla (asesora)",
    icono: UserCheck,
    detalle: null, // botones: se dibujan aparte para marcar "Lo tomo"
  },
  {
    hora: "Dom 10:02",
    titulo: "Chequeo a las 24 h",
    icono: ShieldCheck,
    detalle: (
      <span className="block rounded-[10px] rounded-tl-[3px] bg-white px-3 py-2 text-[13px] leading-snug text-[#111]">
        Sí, ya fui a verlo 🙌
      </span>
    ),
  },
];

const ENTRE_EVENTOS_MS = 700;

/**
 * Hero: el recorrido de un lead en 5 eventos, uno cada 700 ms. Se reproduce una vez al cargar
 * (el hero ya está en pantalla) y con el botón "Repetir". Con movimiento reducido se ve completo.
 * Desde el borde inferior de esta tarjeta nace el hilo del lead (data-hilo="inicio").
 */
export function RecorridoLead({ className }: { className?: string }) {
  const reduced = !!useReducedMotion();
  const [shown, setShown] = useState(0);
  const [tomado, setTomado] = useState(false);
  const [corrida, setCorrida] = useState(0);

  useEffect(() => {
    if (reduced) return;
    if (shown < EVENTOS.length) {
      const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 500 : ENTRE_EVENTOS_MS);
      return () => clearTimeout(t);
    }
  }, [shown, reduced, corrida]);

  useEffect(() => {
    if (reduced || shown < 4 || tomado) return;
    const t = setTimeout(() => setTomado(true), 450);
    return () => clearTimeout(t);
  }, [shown, reduced, tomado]);

  const visibles = reduced ? EVENTOS.length : shown;
  const marcado = reduced || tomado;
  const terminado = visibles >= EVENTOS.length;

  function repetir() {
    setShown(0);
    setTomado(false);
    setCorrida((c) => c + 1);
  }

  return (
    <div className={cn("relative rounded-[20px] border border-white/10 bg-navy-mid p-5 shadow-[0_24px_64px_rgba(0,0,0,.35)] md:p-6", className)}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="font-display text-[14px] font-bold text-white">Recorrido de un lead</p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={repetir}
            disabled={!terminado}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2.5 text-[12.5px] font-semibold text-white/70 transition-colors hover:text-white disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            Repetir
          </button>
          <DatosEjemplo dark />
        </div>
      </div>
      <MockupFrame label="Ejemplo del recorrido de un lead con Sifer: formulario en un portal, mensaje de WhatsApp a los 38 segundos, visita agendada, derivación a la asesora y chequeo al día siguiente.">
          <ol className="relative">
            {/* Línea del recorrido: crece a medida que aparecen los eventos */}
            <span className="absolute bottom-12 left-[15px] top-4 w-px bg-white/10" aria-hidden="true" />
            <m.span
              className="absolute bottom-12 left-[15px] top-4 w-px origin-top bg-azul"
              initial={false}
              animate={{ scaleY: Math.max(visibles - 1, 0) / (EVENTOS.length - 1) }}
              transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
              aria-hidden="true"
            />
            {EVENTOS.map((ev, i) => {
              const on = i < visibles;
              const Icon = ev.icono;
              return (
                <m.li
                  key={`${corrida}-${i}`}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="relative flex gap-3 pb-4 last:pb-0"
                >
                  <span
                    className={cn(
                      "relative z-10 grid h-[31px] w-[31px] shrink-0 place-items-center rounded-full border transition-colors duration-300",
                      on ? "border-azul bg-azul text-white" : "border-white/15 bg-navy text-white/40",
                    )}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="flex flex-wrap items-baseline gap-x-2 text-[13.5px] leading-tight">
                      <span className="tabular font-display font-bold text-azul-claro">{ev.hora}</span>
                      <span className="font-semibold text-white">{ev.titulo}</span>
                    </p>
                    <div className="mt-1.5 text-[13px]">
                      {i === 3 ? (
                        <span className="flex gap-2">
                          <span
                            className={cn(
                              "rounded-md px-3 py-1.5 text-[12.5px] font-semibold transition-colors duration-300",
                              marcado ? "bg-azul text-white" : "border border-white/20 text-white/80",
                            )}
                          >
                            {marcado ? "✓ Lo tomo" : "Lo tomo"}
                          </span>
                          <span className="rounded-md border border-white/15 px-3 py-1.5 text-[12.5px] font-semibold text-white/50">
                            No puedo
                          </span>
                        </span>
                      ) : (
                        ev.detalle
                      )}
                    </div>
                  </div>
                </m.li>
              );
            })}
          </ol>
      </MockupFrame>

      {/* Ancla del hilo del lead: borde inferior de la tarjeta */}
      <span data-hilo="inicio" className="absolute bottom-0 left-1/2 h-px w-px" aria-hidden="true" />
    </div>
  );
}
