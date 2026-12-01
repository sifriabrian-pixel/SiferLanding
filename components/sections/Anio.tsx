"use client";

import { useSyncExternalStore } from "react";

const BUILD = new Date().getFullYear();
const sinSuscripcion = () => () => {};

/** Año del copyright: el del navegador del visitante (el del build en el HTML estático). */
export function Anio() {
  const anio = useSyncExternalStore(sinSuscripcion, () => new Date().getFullYear(), () => BUILD);
  return <>{anio}</>;
}
