import { Building2, Eye, Lock, Timer, UserRound, type LucideIcon } from "lucide-react";
import { FranquiciasVisual } from "@/components/mockups/FranquiciasVisual";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";

const PUNTOS: { icono: LucideIcon; titulo: string; texto: string }[] = [
  { icono: UserRound, titulo: "Cada asesor con su agente", texto: "Su nombre, su tono, sus propiedades y su agenda." },
  { icono: Eye, titulo: "Todo a la vista", texto: "Ves cada conversación con un lead, de la IA y del asesor, en un solo panel." },
  { icono: Lock, titulo: "Lo personal queda afuera", texto: "Los chats personales no se ven ni se guardan. Solo los contactos que entraron como lead." },
  { icono: Timer, titulo: "Alta en 10 minutos", texto: "El asesor recibe un link, conecta su número y queda andando." },
  { icono: Building2, titulo: "La cartera es de la oficina", texto: "Si un asesor se va, sus leads se reasignan con un clic y el historial queda." },
];

export function Franquicias() {
  return (
    <Section id="franquicias" fondo="hueso" labelledBy="franquicias-titulo">
      <Reveal>
        <Encabezado
          id="franquicias-titulo"
          eyebrow="Para franquicias"
          titulo="Un agente de IA en el WhatsApp de cada asesor"
          bajada="Para oficinas RE/MAX, Keller Williams, Century 21 y equipos donde cada asesor trabaja su propia cartera."
        />
      </Reveal>

      <FranquiciasVisual className="mt-12 md:mt-16" />

      <ul className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
        {PUNTOS.map((p, i) => {
          const Icon = p.icono;
          return (
            <Reveal as="li" key={p.titulo} delay={i * 0.08}>
              <Icon className="h-5 w-5 text-azul" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-3 font-display text-[16px] font-bold text-texto">{p.titulo}</h3>
              <p className="mt-1.5 text-[14.5px] text-gris-oscuro">{p.texto}</p>
            </Reveal>
          );
        })}
      </ul>

      <div className="mt-12">
        <ButtonLink href="#precios">Ver el Plan Equipo IA</ButtonLink>
      </div>
    </Section>
  );
}
