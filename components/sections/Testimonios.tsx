/* eslint-disable @next/next/no-img-element -- web estática exportada: imágenes sin optimizador */
import { Reveal } from "@/components/ui/Reveal";
import { Encabezado, Section } from "@/components/ui/Section";
import { cn } from "@/components/ui/cn";

// Citas de clientes: NO EDITAR el texto. Se mantienen tal cual o se sacan.
const TESTIMONIOS = [
  {
    cita: (
      <>
        &quot;El sistema nos ayudó muchísimo a mejorar la generación de leads y el seguimiento comercial. Hoy podemos responder más rápido,
        ordenar mejor las oportunidades y cerrar más operaciones de manera consistente.{" "}
        <strong>El cambio en la productividad del equipo fue inmediato.</strong>&quot;
      </>
    ),
    nombre: "Diego",
    cargo: "Broker Manager — Century 21 Seven, Paraguay",
    logo: "/assets/logos/c21seven.jpeg",
    empresa: "Century 21 Seven",
    destacado: true,
  },
  {
    cita: (
      <>
        &quot;Lo que más valoramos fue la facilidad de implementación y el impacto inmediato en nuestra operación.{" "}
        <strong>Pudimos centralizar la gestión comercial y mejorar la comunicación con nuestros prospectos sin complicaciones técnicas.</strong>
        &quot;
      </>
    ),
    nombre: "Montserrat",
    cargo: "Directora — Allegra Casa Inmobiliaria, México",
    logo: "/assets/logos/allegralogo.png",
    empresa: "Allegra Casa Inmobiliaria",
  },
  {
    // REVISAR: Brian decide si queda (menciona marketing inmobiliario). El cargo es el real y no se edita.
    cita: (
      <>
        &quot;El trabajo en marketing inmobiliario tuvo un impacto muy rápido en mis resultados.{" "}
        <strong>Logré duplicar la cantidad de leads calificados con los que conversaba semanalmente</strong> y eso me permitió generar muchas
        más ventas.&quot;
      </>
    ),
    nombre: "Joaquín Maini Cuneo",
    cargo: "Vendedor Senior Top 30 — RE/MAX Forum, Argentina",
    logo: "/assets/logos/remaxforum.png",
    empresa: "RE/MAX Forum",
  },
];

export function Testimonios() {
  return (
    <Section id="testimonios" fondo="blanco" labelledBy="testimonios-titulo">
      <Reveal>
        <Encabezado id="testimonios-titulo" eyebrow="Casos" titulo="Lo que dicen las inmobiliarias" />
      </Reveal>
      <ul className="mt-12 grid gap-5 lg:grid-cols-3">
        {TESTIMONIOS.map((t, i) => (
          <Reveal
            as="li"
            key={t.nombre}
            delay={i * 0.09}
            className={cn(
              "flex flex-col rounded-[18px] p-6 md:p-7",
              t.destacado ? "bg-navy text-white" : "border border-texto/10 bg-hueso text-texto",
            )}
          >
            <figure className="flex h-full flex-col">
              <blockquote
                className={cn(
                  "flex-1 text-[15.5px] leading-relaxed [&_strong]:font-semibold",
                  t.destacado ? "text-white/70 [&_strong]:text-white" : "text-gris-oscuro [&_strong]:text-texto",
                )}
              >
                <p>{t.cita}</p>
              </blockquote>
              <figcaption className={cn("mt-6 flex items-center gap-3 border-t pt-5", t.destacado ? "border-white/10" : "border-texto/10")}>
                <img src={t.logo} alt={t.empresa} loading="lazy" className="h-11 w-11 shrink-0 rounded-full bg-white object-contain p-1" />
                <span className="leading-tight">
                  <span className="block font-display text-[15px] font-bold">{t.nombre}</span>
                  <span className={cn("mt-1 block text-[13px]", t.destacado ? "text-white/55" : "text-gris")}>{t.cargo}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
