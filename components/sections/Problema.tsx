import { Clock, HelpCircle, LogOut, MessageSquareOff, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";

const TARJETAS: { icono: LucideIcon; titulo: string; texto: string }[] = [
  { icono: Clock, titulo: "Consulta a las 22 h. Respuesta al día siguiente.", texto: "Para entonces ya le escribió a otras inmobiliarias." },
  { icono: HelpCircle, titulo: "Se lo pasaste a un asesor. ¿Y después?", texto: "No sabes si lo llamó, si hubo visita o si quedó en el chat." },
  { icono: MessageSquareOff, titulo: "Nadie vuelve a escribirle.", texto: "El que no contestó el primer mensaje queda perdido." },
  { icono: LogOut, titulo: "El asesor se va y se lleva la cartera.", texto: "Los contactos que pagaste quedan en su teléfono." },
];

export function Problema() {
  return (
    <Section id="problema" fondo="navyMid" labelledBy="problema-titulo">
      <Reveal>
        <Encabezado
          id="problema-titulo"
          dark
          eyebrow="El problema"
          titulo={
            <>
              El lead no se pierde en el portal. <span className="text-azul-claro">Se pierde en la espera.</span>
            </>
          }
          bajada="Pagas portales para que te lleguen consultas. Y después pasa esto:"
        />
      </Reveal>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TARJETAS.map((t, i) => {
          const Icon = t.icono;
          return (
            <Reveal as="li" key={t.titulo} delay={i * 0.09} className="rounded-[16px] border border-white/10 bg-white/[0.04] p-6">
              <Icon className="h-6 w-6 text-azul-claro" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4 font-display text-[17px] font-bold leading-snug text-white">{t.titulo}</h3>
              <p className="mt-2 text-[15px] text-white/60">{t.texto}</p>
            </Reveal>
          );
        })}
      </ul>

      <Reveal className="mt-12 border-l-2 border-azul pl-6 md:mt-16">
        <p className="max-w-[44rem] font-display text-[20px] font-bold leading-snug text-white md:text-[24px]">
          &ldquo;Sé que me estoy perdiendo ventas, pero no sé exactamente dónde se rompe el proceso.&rdquo;
        </p>
        <p className="mt-3 text-[16px] text-white/60">Si así suena tu oficina, sigue leyendo.</p>
      </Reveal>
    </Section>
  );
}
