import { Plus } from "lucide-react";
import { FAQ as ITEMS } from "@/content/faq";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";

export function FAQ() {
  return (
    <Section id="faq" fondo="blanco" labelledBy="faq-titulo">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <Reveal>
          <Encabezado id="faq-titulo" eyebrow="Preguntas frecuentes" titulo="Todo lo que necesitas saber" />
        </Reveal>
        <Reveal>
          <ul className="divide-y divide-texto/10 border-y border-texto/10">
            {ITEMS.map((it) => (
              <li key={it.pregunta}>
                <details className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-[16px] font-bold text-texto md:text-[17px] [&::-webkit-details-marker]:hidden">
                    {it.pregunta}
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-azul/10 text-azul transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                      <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pb-6 pr-12 text-[15.5px] leading-relaxed text-gris-oscuro">{it.respuesta}</p>
                </details>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
