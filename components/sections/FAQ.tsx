import { Plus } from "lucide-react";
import { FAQ as ITEMS } from "@/content/faq";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";

const MITAD = Math.ceil(ITEMS.length / 2);
// En escritorio, dos columnas independientes: abrir una pregunta no mueve la otra columna
const COLUMNAS = [ITEMS.slice(0, MITAD), ITEMS.slice(MITAD)];

export function FAQ() {
  return (
    <Section id="faq" fondo="blanco" labelledBy="faq-titulo">
      <Reveal>
        <Encabezado id="faq-titulo" eyebrow="Preguntas frecuentes" titulo="Todo lo que necesitas saber" />
      </Reveal>
      <Reveal className="mt-8 grid gap-x-12 lg:grid-cols-2">
        {COLUMNAS.map((col, ci) => (
          <ul key={ci} className="divide-y divide-texto/10 border-t border-texto/10 last:border-b lg:border-b">
            {col.map((it) => (
              <li key={it.pregunta}>
                <details className="group">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3.5 font-display text-[15.5px] font-bold text-texto [&::-webkit-details-marker]:hidden">
                    {it.pregunta}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-azul/10 text-azul transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                      <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="pb-5 pr-10 text-[15px] leading-relaxed text-gris-oscuro">{it.respuesta}</p>
                </details>
              </li>
            ))}
          </ul>
        ))}
      </Reveal>
    </Section>
  );
}
