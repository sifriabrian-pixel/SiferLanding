import { PanelBroker } from "@/components/mockups/PanelBroker";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";

export function Panel() {
  return (
    <Section id="panel" fondo="navy" labelledBy="panel-titulo" className="grid-geo">
      <Reveal>
        <Encabezado
          id="panel-titulo"
          dark
          eyebrow="Panel del broker"
          titulo={
            <>
              Sabes cuántos leads te llegan. <span className="text-azul-claro">Ahora vas a saber qué pasó con cada uno.</span>
            </>
          }
          bajada="El panel no te da listas para revisar. Te avisa cuando algo se cae."
        />
      </Reveal>

      <div className="relative mt-14">
        {/* Ancla del hilo del lead: termina en el borde superior del panel */}
        <span data-hilo="fin" className="absolute left-0 right-0 top-0 h-px" aria-hidden="true" />
        <Reveal>
          <PanelBroker />
        </Reveal>
      </div>

      <p className="mt-8 text-center font-display text-[17px] font-bold text-white">Y cada lunes, un resumen por WhatsApp o email.</p>
    </Section>
  );
}
