"use client";

import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { CheckCheck, Home, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DatosEjemplo, MockupFrame } from "@/components/ui/MockupFrame";
import { TypingDots } from "@/components/ui/TypingDots";
import { cn } from "@/components/ui/cn";
import { EASE } from "@/lib/site";

export type Mensaje =
  | { tipo: "sistema"; texto: string }
  | { tipo: "lead"; texto: string; hora?: string; elige?: string }
  | { tipo: "agente"; texto: string; hora?: string; botones?: string[]; ficha?: { titulo: string; detalle: string } };

const PAUSA_MS = 850;
const ESCRIBIENDO_MS = 650;

/**
 * Chat de WhatsApp visto desde la línea de la inmobiliaria: el agente escribe a la derecha (verde),
 * el lead a la izquierda. Se reproduce una sola vez, cuando entra en pantalla.
 * Con movimiento reducido se ve completo de entrada.
 */
export function ChatScript({
  contacto,
  mensajes,
  resumen,
  className,
}: {
  contacto: string;
  mensajes: Mensaje[];
  resumen: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.35 });
  const reduced = !!useReducedMotion();
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!visto || reduced || shown >= mensajes.length) return;
    const next = mensajes[shown];
    let t: ReturnType<typeof setTimeout>;
    if (next.tipo === "agente" && !typing) {
      t = setTimeout(() => setTyping(true), shown === 0 ? 250 : 350);
    } else if (next.tipo === "agente") {
      t = setTimeout(() => {
        setTyping(false);
        setShown((s) => s + 1);
      }, ESCRIBIENDO_MS);
    } else {
      t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 300 : PAUSA_MS);
    }
    return () => clearTimeout(t);
  }, [visto, reduced, shown, typing, mensajes]);

  const visibles = reduced ? mensajes.length : shown;
  const elegidas = new Set(
    mensajes.slice(0, visibles).flatMap((msg) => (msg.tipo === "lead" && msg.elige ? [msg.elige] : [])),
  );

  return (
    <MockupFrame label={resumen} className={className}>
      <div ref={ref} className="mx-auto w-full max-w-[400px] overflow-hidden rounded-[22px] bg-[#ECE5DD] shadow-sifer">
        <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#128C7E] font-display text-[13px] font-bold">
            {contacto.slice(0, 1)}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[14.5px] font-semibold">{contacto}</span>
            <span className="block text-[11.5px] text-white/75">{typing ? "Agente IA escribiendo..." : "Tu WhatsApp Business"}</span>
          </span>
          <DatosEjemplo dark />
        </div>

        <div className="flex h-[400px] flex-col justify-end gap-2 overflow-hidden px-3 py-4 md:h-[430px]">
          <AnimatePresence initial={false}>
            {mensajes.slice(0, visibles).map((msg, i) => (
              <m.div
                key={i}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className={cn(
                  "flex flex-col",
                  msg.tipo === "sistema" ? "items-center" : msg.tipo === "agente" ? "items-end" : "items-start",
                )}
              >
                {msg.tipo === "sistema" ? (
                  <span className="rounded-lg bg-[#FFF5C4] px-3 py-1.5 text-center text-[11.5px] font-medium text-[#54656F] shadow-sm">
                    {msg.texto}
                  </span>
                ) : (
                  <>
                    <div
                      className={cn(
                        "max-w-[85%] rounded-[12px] px-3 py-2 text-[13.5px] leading-snug text-[#111] shadow-sm",
                        msg.tipo === "agente" ? "rounded-tr-[3px] bg-[#DCF8C6]" : "rounded-tl-[3px] bg-white",
                      )}
                    >
                      {msg.tipo === "agente" && (
                        <span className="mb-0.5 flex items-center gap-1 text-[10.5px] font-semibold text-[#128C7E]">
                          <Sparkles className="h-3 w-3" strokeWidth={2.5} />
                          Agente IA
                        </span>
                      )}
                      {msg.texto}
                      {msg.tipo === "agente" && msg.ficha && (
                        <span className="mt-2 flex items-center gap-2.5 rounded-lg bg-white/80 p-2">
                          <span className="grid h-11 w-14 shrink-0 place-items-center rounded-md bg-gradient-to-br from-azul-claro/50 to-azul-2/60 text-white">
                            <Home className="h-5 w-5" strokeWidth={2} />
                          </span>
                          <span className="leading-tight">
                            <span className="block text-[12.5px] font-semibold">{msg.ficha.titulo}</span>
                            <span className="block text-[11.5px] text-[#54656F]">{msg.ficha.detalle}</span>
                          </span>
                        </span>
                      )}
                      <span className="mt-0.5 flex items-center justify-end gap-1 text-[10.5px] text-black/40">
                        {msg.hora ?? ""}
                        {msg.tipo === "agente" && <CheckCheck className="h-3.5 w-3.5 text-[#34B7F1]" strokeWidth={2.5} />}
                      </span>
                    </div>
                    {msg.tipo === "agente" && msg.botones && (
                      <div className="mt-1 flex w-[85%] flex-col gap-1">
                        {msg.botones.map((b) => (
                          <span
                            key={b}
                            className={cn(
                              "rounded-[10px] px-3 py-2 text-center text-[13px] font-medium text-[#027EB5] shadow-sm transition-colors duration-300",
                              elegidas.has(b) ? "bg-[#D6EEFB]" : "bg-white",
                            )}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </m.div>
            ))}
            {typing && !reduced && (
              <m.div
                key="typing"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="self-end rounded-[12px] rounded-tr-[3px] bg-[#DCF8C6] px-4 py-3"
              >
                <TypingDots dotClass="bg-[#128C7E]" />
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MockupFrame>
  );
}
