import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function CTAFinal() {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" data-tone="dark" className="relative overflow-hidden bg-navy py-24 text-center text-white md:py-32">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(39,98,234,.2),transparent_70%)]"
        aria-hidden="true"
      />
      <Reveal className="relative mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <h2 id="contacto-titulo" className="h2-sifer mx-auto max-w-[20ch]">
          ¿Cuánto esperan hoy <span className="text-azul-claro">tus leads?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[36rem] text-[17px] text-white/65">
          En 30 minutos lo medimos con tus números y te mostramos cuántos estás perdiendo.
        </p>
        {/* PENDIENTE: evaluar si la calculadora de ROI (roi-calculator-sifer) se suma como CTA; revisar su contenido antes */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton mensaje="A" origen="cierre" label="Agenda la llamada" />
          <WhatsAppButton mensaje="E" origen="cierre" label="Escríbenos por WhatsApp" variant="bordeClaro" flecha={false} />
        </div>
      </Reveal>
    </section>
  );
}
