import { ArrowRight, CalendarCheck, Clock, PhoneCall, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const INDICADORES: { icono: LucideIcon; nombre: string }[] = [
  { icono: Clock, nombre: "Tiempo de primera respuesta" },
  { icono: PhoneCall, nombre: "% de leads contactados" },
  { icono: CalendarCheck, nombre: "Visitas por mes" },
];

export function Piloto() {
  return (
    <Section id="piloto" fondo="navy" labelledBy="piloto-titulo" className="grid-geo">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow text-azul-claro">Piloto</p>
          <h2 id="piloto-titulo" className="h2-sifer mt-3 text-white">
            Pruébalo 30 días con una oficina
          </h2>
          <p className="mt-4 max-w-[34rem] text-[17px] leading-relaxed text-white/65">
            Antes de arrancar medimos tres números: cuánto tarda la primera respuesta, qué porcentaje de leads se contacta y cuántas
            visitas tienes por mes. A los 30 días los comparamos.
          </p>
          <WhatsAppButton mensaje="D" origen="piloto" label="Quiero el piloto" className="mt-8 w-full sm:w-auto" />
        </Reveal>

        <ul className="grid gap-3">
          {INDICADORES.map((ind, i) => {
            const Icon = ind.icono;
            return (
              <Reveal
                as="li"
                key={ind.nombre}
                delay={i * 0.1}
                className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[14px] border border-white/10 bg-white/[0.04] px-5 py-4"
              >
                <Icon className="h-5 w-5 text-azul-claro" strokeWidth={1.75} aria-hidden="true" />
                <span className="flex-1 font-display text-[15px] font-bold text-white">{ind.nombre}</span>
                <span className="flex items-center gap-2 text-[13px] font-semibold">
                  <span className="rounded-md border border-white/15 px-2.5 py-1 text-white/60">Día 1</span>
                  <ArrowRight className="h-4 w-4 text-azul-claro" strokeWidth={2.5} aria-label="comparado con" />
                  <span className="rounded-md bg-azul px-2.5 py-1 text-white">Día 30</span>
                </span>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
