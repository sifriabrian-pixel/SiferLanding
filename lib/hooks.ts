"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

/**
 * Para los mockups: `active` es true solo cuando están en pantalla y el usuario
 * no pidió movimiento reducido. Fuera de pantalla se pausan.
 */
export function useMockupActive<T extends Element = HTMLDivElement>(amount = 0.3) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount });
  const reduced = !!useReducedMotion();
  return { ref, inView, reduced, active: inView && !reduced };
}
