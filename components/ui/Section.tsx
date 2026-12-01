import type { ReactNode } from "react";
import { cn } from "./cn";

export type Fondo = "navy" | "navyMid" | "hueso" | "blanco";

const fondos: Record<Fondo, string> = {
  navy: "bg-navy text-white",
  navyMid: "bg-navy-mid text-white",
  hueso: "bg-hueso text-texto",
  blanco: "bg-white text-texto",
};

export function Section({
  id,
  fondo = "blanco",
  className,
  innerClassName,
  children,
  labelledBy,
}: {
  id?: string;
  fondo?: Fondo;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  const dark = fondo === "navy" || fondo === "navyMid";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={dark ? "dark" : "light"}
      className={cn(fondos[fondo], "relative py-16 md:py-20 lg:py-16", className)}
    >
      <div className={cn("relative mx-auto w-full max-w-[1200px] px-5 md:px-8", innerClassName)}>{children}</div>
    </section>
  );
}

/** Encabezado estándar de sección: eyebrow + h2 + bajada. */
export function Encabezado({
  id,
  eyebrow,
  titulo,
  bajada,
  dark = false,
  center = false,
  className,
}: {
  id: string;
  eyebrow?: string;
  titulo: ReactNode;
  bajada?: ReactNode;
  dark?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(center && "mx-auto text-center", "max-w-[52rem]", className)}>
      {eyebrow && <p className={cn("eyebrow", dark ? "text-azul-claro" : "text-azul")}>{eyebrow}</p>}
      <h2 id={id} className={cn("h2-sifer mt-2", dark ? "text-white" : "text-texto")}>
        {titulo}
      </h2>
      {bajada && <p className={cn("mt-3 text-[16px] md:text-[17px]", dark ? "text-white/65" : "text-gris-oscuro")}>{bajada}</p>}
    </div>
  );
}
