"use client";

import { ArrowRight } from "lucide-react";
import type { MensajeId } from "@/content/config";
import { track } from "@/lib/analytics";
import { buildWaLink, waMensaje } from "@/lib/site";
import { ButtonLink, type Variant } from "./Button";

type Props = {
  /** Mensaje base (A a E, ver content/config.ts). */
  mensaje: MensajeId;
  /** Dónde está el botón: hero, header, cierre, etc. Va al final del mensaje y al evento. */
  origen: string;
  /** Texto extra antes del origen (por ejemplo, los números de la calculadora). */
  extra?: string;
  label: string;
  variant?: Variant;
  className?: string;
  flecha?: boolean;
};

export function WhatsAppButton({ mensaje, origen, extra, label, variant = "primario", className, flecha = true }: Props) {
  return (
    <ButtonLink
      href={buildWaLink(waMensaje(mensaje, origen, extra))}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      className={className}
      onClick={() => track("click_whatsapp", { origen })}
    >
      {label}
      {flecha && <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />}
    </ButtonLink>
  );
}
