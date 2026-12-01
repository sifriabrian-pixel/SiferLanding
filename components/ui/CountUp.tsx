"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Número que cuenta hasta `valor`. Por defecto arranca la primera vez que entra en pantalla;
 * con `alCambiar` anima desde el número que se está mostrando cada vez que cambia (calculadora).
 * Siempre termina en el valor exacto, aunque el navegador frene las animaciones.
 * Con movimiento reducido muestra el valor final directo.
 */
export function CountUp({
  valor,
  sufijo = "",
  duracion = 0.6,
  alCambiar = false,
  className,
}: {
  valor: number;
  sufijo?: string;
  duracion?: number;
  alCambiar?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const visto = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const [mostrado, setMostrado] = useState(alCambiar ? valor : 0);
  const actual = useRef(alCambiar ? valor : 0);

  useEffect(() => {
    if (reduced || (!alCambiar && !visto)) return;
    const desde = actual.current;
    const hasta = valor;
    if (desde === hasta) return;
    const ms = duracion * 1000;
    const t0 = performance.now();
    let raf = 0;
    const paso = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const v = Math.round(desde + (hasta - desde) * (1 - Math.pow(1 - p, 3)));
      actual.current = v;
      setMostrado(v);
      if (p < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    // Cierre garantizado al valor final
    const fin = setTimeout(() => {
      actual.current = hasta;
      setMostrado(hasta);
    }, ms + 50);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fin);
    };
  }, [valor, visto, reduced, alCambiar, duracion]);

  return (
    <span ref={ref} className={className}>
      {(reduced ? valor : mostrado).toLocaleString("es-AR")}
      {sufijo}
    </span>
  );
}
