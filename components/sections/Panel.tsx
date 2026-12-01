import { PanelBroker } from "@/components/mockups/PanelBroker";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";

export function Panel() {
  return (
    <Section id="panel" fondo="navy" labelledBy="panel-titulo" className="grid-geo">
      <Reveal className="grid gap-4 lg:grid-cols-[2.6fr_1fr] lg:items-end lg:gap-10">
        <Encabezado
          id="panel-titulo"
          dark
          eyebrow="Panel del broker"
          className="max-w-none"
          titulo={
            <>
              Sabes cuántos leads te llegan. <br className="hidden lg:block" />
              <span className="text-azul-claro">Ahora vas a saber qué pasó con cada uno.</span>
            </>
          }
        />
        <div className="text-[15px] text-white/65 lg:pb-1">
          <p>El panel no te da listas para revisar. Te avisa cuando algo se cae.</p>
          <p className="mt-2 font-display font-bold text-white">Y cada lunes, un resumen por WhatsApp o email.</p>
        </div>
      </Reveal>

      <div className="relative mt-8">
        {/* Ancla del hilo del lead: termina en el borde superior del panel */}
        <span data-hilo="fin" className="absolute left-0 right-0 top-0 h-px" aria-hidden="true" />
        <Reveal>
          <PanelBroker />
        </Reveal>
      </div>
    </Section>
  );
}
