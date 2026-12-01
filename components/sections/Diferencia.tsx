import { Building2, MessageSquareReply, Repeat, Send, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";

const TARJETAS: { icono: LucideIcon; titulo: string; texto: string }[] = [
  { icono: Send, titulo: "Escribe primero", texto: "No espera a que el lead escriba. Al que deja un formulario le llega un WhatsApp en menos de un minuto." },
  { icono: MessageSquareReply, titulo: "Sigue después de derivar", texto: "Le pregunta al lead si lo contactaron y si hubo visita. Así sabes qué pasó de verdad." },
  { icono: Repeat, titulo: "Reasigna lo que nadie toma", texto: "Si el asesor no responde a tiempo, el lead pasa al siguiente." },
  { icono: Building2, titulo: "La cartera es de la oficina", texto: "Si un asesor se va, sus leads y su historial quedan." },
];

export function Diferencia() {
  return (
    <Section id="diferencia" fondo="blanco" labelledBy="diferencia-titulo">
      <Reveal>
        <Encabezado
          id="diferencia-titulo"
          eyebrow="La diferencia"
          titulo="Lo que un chatbot no hace"
          bajada="Contestar rápido es el piso. Sifer sigue trabajando antes y después de esa respuesta."
        />
      </Reveal>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TARJETAS.map((t, i) => {
          const Icon = t.icono;
          return (
            <Reveal as="li" key={t.titulo} delay={i * 0.09} className="rounded-[16px] border border-texto/10 bg-hueso p-6">
              <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-azul/10">
                <Icon className="h-5 w-5 text-azul" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-[18px] font-bold text-texto">{t.titulo}</h3>
              <p className="mt-2 text-[15px] text-gris-oscuro">{t.texto}</p>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
