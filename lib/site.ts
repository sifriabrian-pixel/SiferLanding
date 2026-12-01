import { WA_MENSAJES, WHATSAPP_NUMERO, type MensajeId } from "@/content/config";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sifer.pro").replace(/\/$/, "");

/** Texto del mensaje con su origen: "Hola, quiero ver una demo de Sifer para mi inmobiliaria (hero)". */
export function waMensaje(id: MensajeId, origen: string, extra?: string) {
  const base = WA_MENSAJES[id].replace(/\.$/, "");
  return extra ? `${base}. ${extra.replace(/\.$/, "")} (${origen})` : `${base} (${origen})`;
}

/** Único lugar donde se arma un link de WhatsApp: https://wa.me/<NUMERO>?text=<mensaje codificado>. */
export function buildWaLink(mensaje: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

export const EASE = [0.22, 1, 0.36, 1] as const;
