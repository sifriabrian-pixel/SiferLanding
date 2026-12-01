import { Calculator } from "lucide-react";
import { PORTALES } from "@/content/config";
import { RecorridoLead } from "@/components/mockups/RecorridoLead";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const DATOS = [
  { valor: "< 60 s", etiqueta: "primera respuesta" },
  { valor: "24/7", etiqueta: "también fuera de horario" },
  { valor: "0 leads", etiqueta: "sin seguimiento" },
];

export function Hero() {
  return (
    <section id="inicio" data-tone="dark" className="grid-geo relative overflow-hidden bg-navy pb-12 pt-[108px] text-white md:pb-10 md:pt-[104px]">
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(39,98,234,.22),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <div>
          <p className="eyebrow inline-flex items-center gap-2 rounded-full border border-azul/40 bg-azul/15 px-4 py-2 text-azul-claro">
            <span className="h-1.5 w-1.5 rounded-full bg-azul-claro" aria-hidden="true" />
            Agentes de IA de WhatsApp para inmobiliarias
          </p>
          <h1 className="h1-sifer mt-5">
            Tus leads ya llegan. <span className="text-azul-claro">Sifer hace que ninguno se pierda.</span>
          </h1>
          <p className="mt-5 max-w-[36rem] text-[16px] leading-[1.6] text-white/70 md:text-[17px]">
            Agentes de IA en tu WhatsApp que contestan al instante, le escriben primero a quien deja un formulario en un portal y
            siguen a cada lead hasta la visita. Y tú ves qué hizo tu equipo con cada uno.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton mensaje="A" origen="hero" label="Agenda una demo" />
            <ButtonLink href="#calculadora" variant="bordeClaro">
              <Calculator className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              Calcula cuántos leads pierdes
            </ButtonLink>
          </div>
          <p className="mt-3 text-[14px] text-white/50">Sin cambiar de CRM. Funciona con WhatsApp y Tokko.</p>
        </div>

        <RecorridoLead className="mx-auto w-full max-w-[440px]" />
      </div>

      <div className="relative mx-auto mt-10 flex w-full max-w-[1200px] flex-col gap-5 px-5 md:px-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <dl className="grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-3 lg:shrink-0 lg:gap-10">
          {DATOS.map((d) => (
            <div key={d.valor}>
              <dt className="sr-only">{d.etiqueta}</dt>
              <dd>
                <span className="tabular block font-display text-[28px] font-extrabold leading-none md:text-[30px]">{d.valor}</span>
                <span className="mt-2 block text-[12.5px] font-medium uppercase tracking-[0.08em] text-white/50">{d.etiqueta}</span>
              </dd>
            </div>
          ))}
        </dl>
        {/* PENDIENTE: Brian confirma qué portales se muestran (se editan en content/config.ts) */}
        <p className="text-[13.5px] leading-relaxed text-white/50 lg:max-w-[30rem] lg:border-t lg:border-white/10 lg:pt-6 lg:text-right">
          Funciona con los leads que ya te llegan de <span className="font-medium text-white/80">{PORTALES.join(" · ")}</span>
        </p>
      </div>
    </section>
  );
}
