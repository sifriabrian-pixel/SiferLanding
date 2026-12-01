import { Check, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";

const FILAS: [string, string][] = [
  ["Primera respuesta: horas, o al día siguiente", "Primera respuesta en menos de 60 segundos, 24/7"],
  ["El lead de formulario espera que alguien lo llame", "Sifer le escribe por WhatsApp apenas deja sus datos"],
  ["\"Te lo paso\" por WhatsApp y nadie sabe si lo tomó", "Resumen + \"Lo tomo / No puedo\" + reasignación"],
  ["El seguimiento depende de cada asesor", "Seguimiento automático hasta que responda"],
  ["El broker sabe lo que le cuentan", "Tiempo de respuesta, visitas por asesor y leads caídos en un panel"],
  ["El asesor que se va se lleva la cartera", "La cartera queda en la oficina"],
  ["La base de contactos vieja nadie la vuelve a tocar", "Campañas de reactivación por WhatsApp"],
];

export function AntesDespues() {
  return (
    <Section id="antes-despues" fondo="blanco" labelledBy="antes-titulo">
      <Reveal>
        <Encabezado id="antes-titulo" eyebrow="Antes y después" titulo="Tu oficina, antes y después de Sifer" />
      </Reveal>

      <div className="mt-12 overflow-hidden rounded-[18px] border border-texto/10">
        <div className="hidden grid-cols-2 border-b border-texto/10 bg-hueso md:grid">
          <p className="px-6 py-4 font-display text-[15px] font-bold text-gris-oscuro">Sin Sifer</p>
          <p className="border-l border-texto/10 px-6 py-4 font-display text-[15px] font-bold text-azul">Con Sifer</p>
        </div>
        <ul>
          {FILAS.map(([antes, despues], i) => (
            <li key={antes} className="grid border-b border-texto/10 last:border-b-0 md:grid-cols-2">
              <Reveal delay={i * 0.06} className="flex items-start gap-3 px-5 py-4 md:px-6">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-gris" strokeWidth={2} aria-hidden="true" />
                <span className="text-[15px] text-gris-oscuro">
                  <span className="sr-only">Sin Sifer: </span>
                  {antes}
                </span>
              </Reveal>
              <Reveal delay={i * 0.06 + 0.12} className="flex items-start gap-3 bg-azul/[0.04] px-5 py-4 md:border-l md:border-texto/10 md:px-6">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-azul" strokeWidth={2.5} aria-hidden="true" />
                <span className="text-[15px] font-medium text-texto">
                  <span className="sr-only">Con Sifer: </span>
                  {despues}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
