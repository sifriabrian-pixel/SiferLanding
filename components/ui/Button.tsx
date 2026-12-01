import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export type Variant = "primario" | "bordeClaro" | "bordeOscuro" | "blanco";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] px-6 py-3 font-display text-[15px] font-bold leading-tight transition-colors duration-200 ease-[var(--ease-sifer)] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primario: "bg-azul text-white shadow-azul hover:bg-azul-2",
  bordeClaro: "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
  bordeOscuro: "border-[1.5px] border-texto/15 text-texto hover:border-azul hover:text-azul",
  blanco: "bg-white text-azul-2 hover:bg-hueso",
};

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function ButtonLink({ variant = "primario", className, children, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </a>
  );
}

export function Button({ variant = "primario", className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}
