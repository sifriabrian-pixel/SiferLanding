"use client";

import { useId, useRef, useState } from "react";
import { CALCULADORA } from "@/content/config";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { track } from "@/lib/analytics";

type Campo = keyof typeof CALCULADORA;

/** Cálculo del spec: leads sin respuesta a tiempo y visitas que no pasan. */
export function calcular(leads: number, respuestaPct: number, visitaPct: number) {
  const sinRespuesta = Math.round(leads * (1 - respuestaPct / 100));
  const visitasPerdidas = Math.round(sinRespuesta * (visitaPct / 100));
  return { sinRespuesta, visitasPerdidas };
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function Control({
  campo,
  label,
  sufijo,
  valor,
  onChange,
}: {
  campo: Campo;
  label: string;
  sufijo?: string;
  valor: number;
  onChange: (v: number) => void;
}) {
  const id = useId();
  const cfg = CALCULADORA[campo];
  const pct = ((valor - cfg.min) / (cfg.max - cfg.min)) * 100;
  const [texto, setTexto] = useState<string | null>(null);

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-semibold leading-snug text-texto">
          {label}
        </label>
        <span className="relative shrink-0">
          <input
            type="number"
            inputMode="numeric"
            aria-label={label}
            min={cfg.min}
            max={cfg.max}
            value={texto ?? String(valor)}
            onChange={(e) => {
              setTexto(e.target.value);
              const n = Number(e.target.value);
              if (e.target.value !== "" && Number.isFinite(n)) onChange(clamp(n, cfg.min, cfg.max));
            }}
            onBlur={() => setTexto(null)}
            className="tabular w-[92px] rounded-[10px] border-[1.5px] border-texto/15 bg-white py-2 pl-3 pr-7 text-right text-[16px] font-semibold text-texto focus:border-azul focus:outline-none"
          />
          {sufijo && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[14px] text-gris">{sufijo}</span>}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="rango mt-4"
        min={cfg.min}
        max={cfg.max}
        step={cfg.paso}
        value={valor}
        style={{ ["--pct" as string]: `${pct}%` }}
        onChange={(e) => {
          setTexto(null);
          onChange(Number(e.target.value));
        }}
      />
      <div className="mt-1.5 flex justify-between text-[12px] text-gris">
        <span>
          {cfg.min.toLocaleString("es-AR")}
          {sufijo}
        </span>
        <span>
          {cfg.max.toLocaleString("es-AR")}
          {sufijo}
        </span>
      </div>
    </div>
  );
}

export function Calculadora() {
  const [leads, setLeads] = useState<number>(CALCULADORA.leads.inicial);
  const [respuesta, setRespuesta] = useState<number>(CALCULADORA.respuestaPrimeraHora.inicial);
  const [visita, setVisita] = useState<number>(CALCULADORA.tasaVisita.inicial);
  const usada = useRef(false);
  const { sinRespuesta, visitasPerdidas } = calcular(leads, respuesta, visita);

  function cambiar(set: (v: number) => void) {
    return (v: number) => {
      set(v);
      if (!usada.current) {
        usada.current = true;
        track("usar_calculadora");
      }
    };
  }

  return (
    <Section id="calculadora" fondo="hueso" labelledBy="calculadora-titulo">
      {/* Escritorio: título y resultado a la izquierda, controles a la derecha. Mobile: título, controles, resultado. */}
      <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-x-14 lg:gap-y-6">
        <Reveal className="lg:col-start-1 lg:row-start-1">
          <Encabezado
            id="calculadora-titulo"
            eyebrow="Calculadora"
            titulo="¿Cuántas visitas se te escapan por mes?"
            bajada="Pon tus números. Es una estimación, no una promesa."
          />
        </Reveal>

        <Reveal className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="rounded-[18px] bg-white p-6 shadow-sifer md:p-7">
            <div className="grid gap-6">
              <Control campo="leads" label="Leads nuevos por mes (portales + WhatsApp)" valor={leads} onChange={cambiar(setLeads)} />
              <Control
                campo="respuestaPrimeraHora"
                label="% de leads que hoy recibe respuesta en la primera hora"
                sufijo="%"
                valor={respuesta}
                onChange={cambiar(setRespuesta)}
              />
              <Control
                campo="tasaVisita"
                label="% de leads contactados que terminan en visita"
                sufijo="%"
                valor={visita}
                onChange={cambiar(setVisita)}
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-start-1 lg:row-start-2">
          <div>
            <div aria-live="polite" data-tone="dark" className="rounded-[14px] bg-navy p-5 text-white md:p-6">
              <p className="text-[15px] leading-relaxed text-white/75 md:text-[16px]">
                Cada mes, unos{" "}
                <CountUp alCambiar valor={sinRespuesta} className="tabular font-display text-[26px] font-extrabold text-white md:text-[30px]" />{" "}
                <strong className="text-white">leads</strong> no reciben respuesta a tiempo. Con tu tasa de visita, son unas{" "}
                <CountUp alCambiar valor={visitasPerdidas} className="tabular font-display text-[26px] font-extrabold text-azul-claro md:text-[30px]" />{" "}
                <strong className="text-white">visitas</strong> que no pasan.
              </p>
            </div>

            <WhatsAppButton
              mensaje="A"
              origen="calculadora"
              extra={`Recibo ${leads} leads por mes`}
              label="Quiero recuperar esas visitas"
              className="mt-5 w-full sm:w-auto"
            />
            <p className="mt-4 text-[13px] leading-relaxed text-gris">
              Estimación con los números que cargaste. Supone que los leads contactados a tiempo se comportan como los que ya
              contactas hoy.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
