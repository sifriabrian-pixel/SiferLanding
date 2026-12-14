"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { cn } from "@/components/ui/cn";

const PASOS = [
  { titulo: "Llega el lead", texto: "De un portal, de Tokko, de tu web o directo por WhatsApp." },
  { titulo: "Sifer escribe primero, en menos de 60 segundos", texto: "Con su nombre, la propiedad que consultó y la ficha real de Tokko." },
  {
    titulo: "Califica y agenda",
    texto:
      "Pregunta lo justo (zona, presupuesto, plazo), entiende lo que el lead escriba o mande por audio, ofrece similares si la propiedad no le cierra y agenda la visita en el calendario del asesor.",
  },
  {
    titulo: "Se lo pasa al asesor",
    texto: "Con un resumen y dos botones: \"Lo tomo\" / \"No puedo\". Si nadie lo toma a tiempo, pasa al siguiente.",
  },
  {
    titulo: "Sigue hasta el final",
    texto: "Si el lead no responde, vuelve a escribirle. Después de derivarlo, le pregunta si lo contactaron y si hubo visita.",
  },
];

/** Paso que se enciende una sola vez, cuando llega a la altura de la punta del hilo (70 % de la pantalla). */
function Paso({ n, titulo, texto, ultimo }: { n: number; titulo: string; texto: string; ultimo: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -30% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <li ref={ref} className={cn("relative flex gap-5", !ultimo && "pb-6")}>
      <span
        data-hilo="paso"
        className={cn(
          "relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 font-display text-[15px] font-extrabold transition-all duration-500 ease-[var(--ease-sifer)] motion-reduce:transition-none",
          on ? "border-azul bg-azul text-white shadow-[0_0_0_6px_rgba(39,98,234,.18)]" : "border-white/30 bg-navy-mid text-white/80",
        )}
      >
        {String(n).padStart(2, "0")}
      </span>
      <div className={cn("pt-1.5 transition-opacity duration-500 motion-reduce:transition-none", on ? "opacity-100" : "opacity-70")}>
        <h3 className="font-display text-[17px] font-bold leading-snug text-white md:text-[18px]">{titulo}</h3>
        <p className="mt-1 text-[14.5px] leading-relaxed text-white/60 md:text-[15px]">{texto}</p>
      </div>
    </li>
  );
}

export function ComoFunciona() {
  return (
    <Section id="como-funciona" fondo="navyMid" labelledBy="como-titulo">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-20">
        <Reveal>
          <Encabezado
            id="como-titulo"
            dark
            eyebrow="Cómo funciona"
            titulo="Del aviso a la visita, sin que nadie se quede esperando"
            bajada="Cinco pasos que corren solos, de día y de noche."
          />
          <WhatsAppButton mensaje="A" origen="como-funciona" label="Agenda una demo" className="mt-8 w-full sm:w-auto" />
        </Reveal>

        <ol className="relative">
          {PASOS.map((p, i) => (
            <Paso key={p.titulo} n={i + 1} titulo={p.titulo} texto={p.texto} ultimo={i === PASOS.length - 1} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
