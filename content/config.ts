/**
 * Configuración de la web de Sifer: lo que cambia seguido vive acá y solo acá.
 * Precios, portales, WhatsApp, mensajes prellenados, redes y valores iniciales de la calculadora.
 */

/** Número de WhatsApp, formato internacional sin + ni espacios. */
export const WHATSAPP_NUMERO = "5493415907951";

/**
 * Mensajes prellenados de WhatsApp. Cada botón le agrega su origen entre paréntesis
 * al final (ver waMensaje en lib/site.ts), para saber desde el chat de dónde vino cada lead.
 */
export const WA_MENSAJES = {
  A: "Hola, quiero ver una demo de Sifer para mi inmobiliaria.",
  B: "Hola, me interesa el Plan Oficina de Sifer.",
  C: "Hola, me interesa el Plan Equipo IA de Sifer para mi equipo de asesores.",
  D: "Hola, quiero hacer el piloto de 30 días de Sifer.",
  E: "Hola, tengo una consulta sobre Sifer.",
} as const;

export type MensajeId = keyof typeof WA_MENSAJES;

/** PENDIENTE: Brian define qué portales se muestran según lo que procese el piloto. */
export const PORTALES = ["Zonaprop", "Argenprop", "Mercado Libre", "Inmuebles24", "InfoCasas", "Tokko Broker"];

/** Precios de lanzamiento en USD. */
export const PRECIOS = {
  oficina: { base: 200, leadsBase: 150, alto: 300, leadsAlto: 300 },
  equipo: { oficina: 400, porAsesor: 60, ejemploAsesores: 5 },
} as const;

export const EJEMPLO_EQUIPO_TOTAL = PRECIOS.equipo.oficina + PRECIOS.equipo.porAsesor * PRECIOS.equipo.ejemploAsesores;

/** Calculadora de leads perdidos: valores iniciales y rangos. */
export const CALCULADORA = {
  leads: { inicial: 200, min: 20, max: 2000, paso: 10 },
  respuestaPrimeraHora: { inicial: 50, min: 0, max: 100, paso: 1 },
  tasaVisita: { inicial: 10, min: 0, max: 100, paso: 1 },
} as const;

export const MAIL = "contacto@sifer.pro";
export const LINKEDIN_URL = "https://www.linkedin.com/company/sifercomercial/about/?viewAsMember=true";
export const INSTAGRAM_URL = "https://www.instagram.com/siferparainmobiliarias/";
