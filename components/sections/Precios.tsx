"use client";

import { Check, ChevronDown, Minus } from "lucide-react";
import { useState } from "react";
import { EJEMPLO_EQUIPO_TOTAL, PRECIOS } from "@/content/config";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { cn } from "@/components/ui/cn";
import { buildWaLink, waMensaje } from "@/lib/site";

const { oficina, equipo } = PRECIOS;

const INCLUYE_OFICINA = [
  "Una línea con agente de IA que atiende, califica y agenda",
  "Derivación al WhatsApp personal de cada asesor",
  "Primer contacto a leads de portales y formularios",
  "Seguimiento automático y chequeo después de derivar",
  "Reasignación de leads no tomados",
  "Panel del broker y resumen semanal",
];

const INCLUYE_EQUIPO = [
  "Un agente de IA en el WhatsApp de cada asesor",
  "Todas las conversaciones con leads en el panel",
  "Alta de asesores en 10 minutos",
  "Reasignación de cartera cuando un asesor se va",
  "Reporte por asesor y ranking semanal",
  "Revisión mensual de resultados con nuestro equipo",
];

type Celda = boolean | string;
const TABLA: { grupo?: string; filas: [string, Celda, Celda][] }[] = [
  {
    filas: [
      ["Respuesta en menos de 60 s, 24/7", true, true],
      ["Primer contacto a leads de portales y formularios", true, true],
      ["Calificación y agenda de visitas", true, true],
      ["Derivación con \"Lo tomo / No puedo\"", true, true],
      ["Seguimiento automático y chequeo después de derivar", true, true],
      ["Reasignación de leads no tomados", true, true],
      ["Panel del broker y resumen semanal", true, true],
    ],
  },
  {
    grupo: "Para equipos",
    filas: [
      ["Agente de IA en el WhatsApp de cada asesor", false, true],
      ["Ver todas las conversaciones con leads", "Hasta la derivación", true],
      ["Alta de asesores en 10 minutos", false, true],
      ["Reasignación de cartera", false, true],
      ["Reporte por asesor y ranking", false, true],
      ["Revisión mensual de resultados", false, true],
      ["Leads incluidos", `${oficina.leadsBase} o ${oficina.leadsAlto} por mes`, "Sin límite"],
    ],
  },
];

function Valor({ v }: { v: Celda }) {
  if (v === true) return <Check className="mx-auto h-5 w-5 text-azul" strokeWidth={2.5} aria-label="Incluido" />;
  if (v === false) return <Minus className="mx-auto h-5 w-5 text-gris/60" strokeWidth={2} aria-label="No incluido" />;
  return <span className="text-[13.5px] font-semibold text-azul">{v}</span>;
}

function Lista({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className={cn("flex gap-2.5 text-[15px] leading-snug", dark ? "text-white/75" : "text-gris-oscuro")}>
          <Check className={cn("mt-0.5 h-4 w-4 shrink-0", dark ? "text-azul-claro" : "text-azul")} strokeWidth={2.75} aria-hidden="true" />
          {it}
        </li>
      ))}
    </ul>
  );
}

export function Precios() {
  const [tablaAbierta, setTablaAbierta] = useState(false);

  return (
    <Section id="precios" fondo="hueso" labelledBy="precios-titulo">
      <Reveal>
        <Encabezado id="precios-titulo" eyebrow="Precios" titulo="Elige según cómo trabaja tu oficina" bajada="Precios de lanzamiento en USD. Sin permanencia." />
      </Reveal>

      <ul className="mx-auto mt-12 grid max-w-[980px] items-stretch gap-6 md:grid-cols-2">
        <Reveal as="li" className="flex">
          <article aria-labelledby="plan-oficina" className="flex w-full flex-col rounded-[20px] border border-texto/10 bg-white p-7 md:p-8">
            <h3 id="plan-oficina" className="font-display text-[22px] font-extrabold text-texto">
              Plan Oficina
            </h3>
            <p className="mt-1.5 text-[15px] text-gris">Para inmobiliarias que atienden por una línea central.</p>
            <p className="mt-6 flex items-baseline gap-1.5">
              <span className="tabular font-display text-[44px] font-extrabold leading-none tracking-[-0.03em] text-texto">USD {oficina.base}</span>
              <span className="text-[16px] font-semibold text-gris">/mes</span>
            </p>
            <p className="mt-2 text-[14.5px] text-gris-oscuro">hasta {oficina.leadsBase} leads nuevos por mes</p>
            <p className="tabular mt-1 text-[14px] text-gris">
              USD {oficina.alto}/mes hasta {oficina.leadsAlto} leads
            </p>
            <div className="my-6 h-px bg-texto/10" />
            <Lista items={INCLUYE_OFICINA} />
            <div className="mt-auto pt-8">
              <WhatsAppButton mensaje="B" origen="precio-oficina" label="Quiero el Plan Oficina" variant="bordeOscuro" className="w-full" />
            </div>
          </article>
        </Reveal>

        <Reveal as="li" delay={0.1} className="flex">
          <article aria-labelledby="plan-equipo" data-tone="dark" className="relative flex w-full flex-col rounded-[20px] bg-navy p-7 text-white shadow-sifer md:p-8">
            <span className="absolute -top-3 left-7 rounded-full bg-azul px-3.5 py-1.5 font-display text-[11.5px] font-bold uppercase tracking-[0.08em] text-white">
              Para franquicias y equipos
            </span>
            <h3 id="plan-equipo" className="font-display text-[22px] font-extrabold">
              Plan Equipo IA
            </h3>
            <p className="mt-1.5 text-[15px] text-white/60">Para equipos donde cada asesor trabaja su propia cartera.</p>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
              <span className="tabular font-display text-[44px] font-extrabold leading-none tracking-[-0.03em]">USD {equipo.oficina}</span>
              <span className="text-[16px] font-semibold text-white/60">/mes por oficina</span>
            </p>
            <p className="mt-2 text-[14.5px] text-white/80">+ USD {equipo.porAsesor} por asesor conectado</p>
            <p className="tabular mt-1 text-[14px] text-white/55">
              Sin límite de leads. Ejemplo: {equipo.ejemploAsesores} asesores = USD {EJEMPLO_EQUIPO_TOTAL}/mes
            </p>
            <div className="my-6 h-px bg-white/10" />
            <p className="mb-3 text-[15px] font-semibold">Todo lo del Plan Oficina, más:</p>
            <Lista items={INCLUYE_EQUIPO} dark />
            <div className="mt-auto pt-8">
              <WhatsAppButton mensaje="C" origen="precio-equipo" label="Quiero el Plan Equipo IA" className="w-full" />
            </div>
          </article>
        </Reveal>
      </ul>

      <p className="mt-10 text-center text-[16px] text-gris-oscuro">
        ¿Más de {oficina.leadsAlto} leads por mes o varias sucursales?{" "}
        <a href={buildWaLink(waMensaje("A", "precio-medida"))} target="_blank" rel="noopener noreferrer" className="font-semibold text-azul underline underline-offset-4">
          Hablemos
        </a>
      </p>

      <div className="mx-auto mt-10 max-w-[980px]">
        <button
          type="button"
          aria-expanded={tablaAbierta}
          aria-controls="tabla-planes"
          onClick={() => setTablaAbierta((v) => !v)}
          className="flex min-h-12 w-full items-center justify-between rounded-[14px] border border-texto/10 bg-white px-5 font-display text-[15px] font-bold text-texto md:hidden"
        >
          Comparar planes
          <ChevronDown className={cn("h-5 w-5 text-azul transition-transform duration-300", tablaAbierta && "rotate-180")} aria-hidden="true" />
        </button>

        <div id="tabla-planes" className={cn("mt-3 overflow-x-auto rounded-[16px] border border-texto/10 bg-white md:mt-0 md:block", tablaAbierta ? "block" : "hidden")}>
          <table className="w-full min-w-[520px] border-collapse text-[14px]">
            <caption className="sr-only">Comparación entre Plan Oficina y Plan Equipo IA</caption>
            <thead>
              <tr className="border-b border-texto/10">
                <th scope="col" className="px-5 py-4 text-left font-display text-[14px] font-bold text-gris">
                  Comparar planes
                </th>
                <th scope="col" className="w-[24%] px-3 py-4 text-center font-display text-[14px] font-bold text-texto">
                  Plan Oficina
                </th>
                <th scope="col" className="w-[24%] px-3 py-4 text-center font-display text-[14px] font-bold text-texto">
                  Plan Equipo IA
                </th>
              </tr>
            </thead>
            {TABLA.map((g, gi) => (
              <tbody key={gi}>
                {g.grupo && (
                  <tr className="border-b border-texto/10 bg-hueso">
                    <th scope="colgroup" colSpan={3} className="eyebrow px-5 py-2.5 text-left text-azul">
                      {g.grupo}
                    </th>
                  </tr>
                )}
                {g.filas.map(([f, a, b]) => (
                  <tr key={f} className="border-b border-texto/10 last:border-b-0">
                    <th scope="row" className="px-5 py-3 text-left font-normal text-texto">
                      {f}
                    </th>
                    <td className="px-3 py-3 text-center">
                      <Valor v={a} />
                    </td>
                    <td className="px-3 py-3 text-center">
                      <Valor v={b} />
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>

        <p className="mt-5 text-center text-[13px] leading-relaxed text-gris">
          Lead nuevo = contacto que escribe o al que le escribimos por primera vez en el mes. Si te pasas de tu escalón, el agente sigue
          atendiendo igual: lo revisamos juntos y ajustamos el plan. Setup único según integraciones. Las campañas de reactivación se
          cobran por envío. Los mensajes de WhatsApp los cobra Meta según su tarifa. Precios de lanzamiento.
        </p>
      </div>
    </Section>
  );
}
