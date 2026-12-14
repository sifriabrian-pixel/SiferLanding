"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { MessageCircle, RefreshCw, Send, Users, type LucideIcon } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { ChatScript, type Mensaje } from "@/components/mockups/ChatScript";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";
import { cn } from "@/components/ui/cn";
import { track } from "@/lib/analytics";
import { EASE } from "@/lib/site";

type Trabajo = {
  id: string;
  nombre: string;
  etiqueta: "Entrante" | "Saliente";
  icono: LucideIcon;
  texto: string;
  contacto: string;
  resumen: string;
  chat: Mensaje[];
};

const TRABAJOS: Trabajo[] = [
  {
    id: "atencion",
    nombre: "Atención",
    etiqueta: "Entrante",
    icono: MessageCircle,
    texto: "Responde 24/7, en menos de 60 segundos, cada mensaje o audio que entra por WhatsApp, con la ficha real de la propiedad.",
    contacto: "Lead · Casa en Funes",
    resumen: "Ejemplo de chat: un lead pregunta a las 23:41 por una casa en Funes y el agente responde con la ficha y una pregunta de calificación.",
    chat: [
      { tipo: "lead", hora: "23:41", texto: "Hola, vi la casa de 3 dormitorios en Funes. ¿Tiene cochera?" },
      {
        tipo: "agente",
        hora: "23:41",
        texto: "¡Hola! Sí, tiene cochera para 2 autos y patio con parrilla. Te paso la ficha 👇",
        ficha: { titulo: "Casa 3 dorm. · Funes", detalle: "USD 185.000 (precio de ejemplo)" },
      },
      { tipo: "agente", hora: "23:41", texto: "¿La buscas para vivir o para invertir?" },
    ],
  },
  {
    id: "primer-contacto",
    nombre: "Primer contacto",
    etiqueta: "Saliente",
    icono: Send,
    texto: "Si alguien deja un formulario en un portal o en tu web, el agente le escribe por WhatsApp en menos de un minuto.",
    contacto: "Martina R.",
    resumen: "Ejemplo de chat: Martina deja un formulario en Zonaprop, el agente le escribe primero, le ofrece horarios y agenda la visita con su asesora.",
    chat: [
      { tipo: "sistema", texto: "Nuevo lead · Formulario en Zonaprop · 22:14" },
      {
        tipo: "agente",
        hora: "22:14",
        texto:
          "Hola Martina, soy Valeria de Grupo Norte Propiedades. Vi que consultaste por el departamento de 2 dormitorios en Núñez. ¿Te mando más fotos o prefieres coordinar una visita?",
      },
      { tipo: "lead", hora: "22:16", texto: "Hola! Sí, me interesa verlo." },
      { tipo: "agente", hora: "22:16", texto: "Tengo estos horarios:", botones: ["Jueves 18:00", "Sábado 11:00", "Sábado 12:30"] },
      { tipo: "lead", hora: "22:17", texto: "Sábado 11:00", elige: "Sábado 11:00" },
      { tipo: "agente", hora: "22:17", texto: "Listo, quedó agendada. Te acompaña Carla, tu asesora." },
    ],
  },
  {
    id: "seguimiento",
    nombre: "Seguimiento",
    etiqueta: "Saliente",
    icono: RefreshCw,
    texto: "Si el lead no responde, vuelve a escribirle con algo nuevo cada vez. Y después de derivarlo, le pregunta si hubo visita.",
    contacto: "Lucas M.",
    resumen: "Ejemplo de chat: Lucas no respondía hace 24 horas; el agente le ofrece una propiedad similar y el lead vuelve a conversar.",
    chat: [
      { tipo: "sistema", texto: "Sin respuesta hace 24 h" },
      {
        tipo: "agente",
        hora: "10:05",
        texto:
          "Hola Lucas, ¿pudiste ver el depto de Pichincha? Entró uno similar a dos cuadras, con balcón y a un precio parecido. ¿Te lo paso?",
      },
      { tipo: "lead", hora: "10:12", texto: "Uh, sí, pásamelo" },
      { tipo: "sistema", texto: "Lead reactivado · Pasado a Martín" },
    ],
  },
  {
    id: "reactivacion",
    nombre: "Reactivación",
    etiqueta: "Saliente",
    icono: Users,
    texto: "Campañas por WhatsApp a los contactos que quedaron dormidos, de a poco y con opción de baja, para cuidar tu número.",
    contacto: "Sofía G.",
    resumen: "Ejemplo de chat: campaña de reactivación a contactos que consultaron en 2025; Sofía pide ver las opciones nuevas.",
    chat: [
      { tipo: "sistema", texto: "Campaña \"Consultas 2025\" · enviado a 150 contactos" },
      {
        tipo: "agente",
        hora: "11:30",
        texto:
          "Hola Sofía, hace unos meses consultaste por un 2 ambientes en Centro. Bajaron los precios en la zona y tengo 3 opciones nuevas. ¿Te las mando? (Responde BAJA si no quieres recibir más mensajes)",
      },
      { tipo: "lead", hora: "11:34", texto: "Sí, mándamelas" },
    ],
  },
];

export function Solucion() {
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();

  function elegir(i: number, focus = false) {
    if (i !== sel) track("ver_trabajo", { trabajo: TRABAJOS[i].id });
    setSel(i);
    const el = tabs.current[i];
    if (el) {
      if (focus) el.focus();
      el.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduced ? "auto" : "smooth" });
    }
  }

  function onKey(e: KeyboardEvent) {
    const n = TRABAJOS.length;
    if (e.key === "ArrowRight") elegir((sel + 1) % n, true);
    else if (e.key === "ArrowLeft") elegir((sel - 1 + n) % n, true);
    else if (e.key === "Home") elegir(0, true);
    else if (e.key === "End") elegir(n - 1, true);
    else return;
    e.preventDefault();
  }

  const t = TRABAJOS[sel];

  return (
    <Section id="solucion" fondo="navy" labelledBy="solucion-titulo" className="grid-geo">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
        <div className="min-w-0">
          <Reveal>
            <Encabezado id="solucion-titulo" dark eyebrow="La solución" titulo="Un agente, cuatro trabajos" bajada="Todo lo que pasa por WhatsApp, atendido con IA." />
          </Reveal>

          <div
            role="tablist"
            aria-label="Trabajos del agente"
            onKeyDown={onKey}
            className="no-scrollbar -mx-5 mt-7 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0"
          >
            {TRABAJOS.map((tr, i) => {
              const Icon = tr.icono;
              const on = i === sel;
              return (
                <button
                  key={tr.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${tr.id}`}
                  aria-selected={on}
                  aria-controls={`panel-${tr.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => elegir(i)}
                  className={cn(
                    "flex min-h-12 shrink-0 snap-start items-center gap-2 rounded-[10px] border px-4 py-2.5 text-[15px] font-semibold transition-colors duration-200",
                    on ? "border-azul bg-azul text-white shadow-azul" : "border-white/12 bg-white/[0.04] text-white/75 hover:border-white/30 hover:text-white",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  {tr.nombre}
                  <span
                    className={cn(
                      "ml-auto rounded px-1.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide",
                      on ? "bg-white/20" : "bg-white/10 text-white/60",
                    )}
                  >
                    {tr.etiqueta}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={t.id}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="mt-7"
              aria-live="polite"
            >
              <p className="eyebrow text-azul-claro">
                {t.nombre} · {t.etiqueta}
              </p>
              <h3 className="mt-2 font-display text-[21px] font-extrabold leading-snug text-white md:text-[24px]">{t.texto}</h3>
            </m.div>
          </AnimatePresence>
        </div>

        {/* El panel de la pestaña es el chat de ejemplo (MockupFrame le da un resumen accesible) */}
        <div role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} className="min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={t.id}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <ChatScript contacto={t.contacto} mensajes={t.chat} resumen={t.resumen} />
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
