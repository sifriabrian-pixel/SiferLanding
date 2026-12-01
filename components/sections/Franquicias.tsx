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
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
        <div className="min-w-0">
          <Reveal>
            <Encabezado
              id="franquicias-titulo"
              eyebrow="Para franquicias"
              titulo="Un agente de IA en el WhatsApp de cada asesor"
              bajada="Para oficinas RE/MAX, Keller Williams, Century 21 y equipos donde cada asesor trabaja su propia cartera."
            />
          </Reveal>

          <ul className="mt-7 space-y-3.5">
            {PUNTOS.map((p, i) => {
              const Icon = p.icono;
              return (
                <Reveal as="li" key={p.titulo} delay={i * 0.08} className="flex gap-3">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-azul" strokeWidth={1.75} aria-hidden="true" />
                  <p className="text-[15px] leading-snug text-gris-oscuro">
                    <strong className="font-display font-bold text-texto">{p.titulo}.</strong> {p.texto}
                  </p>
                </Reveal>
              );
            })}
          </ul>

          <div className="mt-8">
            <ButtonLink href="#precios">Ver el Plan Equipo IA</ButtonLink>
          </div>
        </div>

        <FranquiciasVisual className="min-w-0" />
      </div>
    </Section>
  );
}
