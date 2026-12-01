import type { ReactNode } from "react";
import { cn } from "./cn";

/**
 * Envoltorio accesible de mockups: para lectores de pantalla es una imagen con un
 * resumen (aria-label); el contenido animado interno queda oculto (aria-hidden).
 */
export function MockupFrame({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className={className}>
      <div aria-hidden="true" className="h-full w-full">
        {children}
      </div>
    </div>
  );
}

/** Etiqueta obligatoria en todos los mockups con números o datos. */
export function DatosEjemplo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 whitespace-nowrap rounded-md px-2 py-1 font-display text-[10.5px] font-bold uppercase tracking-[0.08em]",
        dark ? "bg-white/10 text-white/70" : "bg-gris-claro text-gris",
        className,
      )}
    >
      Datos de ejemplo
    </span>
  );
}
