/**
 * Medición: Meta Pixel + GA4.
 * - Si no hay IDs cargados en las variables de entorno, no se inyecta ningún script.
 * - Los scripts se cargan recién con la primera interacción del usuario (scroll, toque, tecla)
 *   para no afectar la velocidad de carga.
 */

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { queue?: unknown[]; callMethod?: (...a: unknown[]) => void; loaded?: boolean; version?: string; push?: unknown };
    _fbq?: unknown;
  }
}

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

let loaded = false;

function injectScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

export function loadAnalytics() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;

  if (GA4_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);
    injectScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
  }

  if (PIXEL_ID && !window.fbq) {
    // Snippet oficial de Meta Pixel (cola de eventos hasta que carga el script)
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    } as NonNullable<Window["fbq"]>;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    injectScript("https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }
}

/** Eventos del spec y su equivalente estándar en el Pixel */
const PIXEL_MAP: Record<string, string | undefined> = {
  click_whatsapp: "Contact",
};

export type EventName = "click_whatsapp" | "ver_trabajo" | "usar_calculadora" | "scroll_75";

export function track(event: EventName, params: Params = {}) {
  if (typeof window === "undefined") return;
  loadAnalytics();
  if (GA4_ID && window.gtag) window.gtag("event", event, params);
  const pixelEvent = PIXEL_MAP[event];
  if (PIXEL_ID && pixelEvent && window.fbq) window.fbq("track", pixelEvent, params);
  if (process.env.NODE_ENV === "development") console.debug("[analytics]", event, params);
}
