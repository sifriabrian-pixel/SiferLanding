/* eslint-disable @next/next/no-img-element -- web estática exportada: imágenes sin optimizador */

// escala: algunos archivos traen margen blanco propio; se agrandan para igualar el tamaño visual
const CLIENTES: { nombre: string; src?: string; escala?: string }[] = [
  { nombre: "Century 21 Seven", src: "/assets/logos/c21seven.jpeg" },
  { nombre: "RE/MAX Diamond", src: "/assets/logos/remaxdiamond.png" },
  { nombre: "RE/MAX Impacta", src: "/assets/logos/remaximpacta.webp", escala: "scale-[1.7]" },
  { nombre: "RE/MAX VIP", src: "/assets/logos/remaxvip.png" },
  { nombre: "Keller Williams Paraguay", src: "/assets/logos/kellerwilliams.png" },
];

export function Clientes() {
  return (
    <section id="clientes" aria-labelledby="clientes-titulo" data-tone="light" className="border-y border-texto/10 bg-white py-10 md:py-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <h2 id="clientes-titulo" className="eyebrow text-center text-gris">
          Inmobiliarias de la región que ya trabajan con Sifer
        </h2>
        <ul className="mt-7 grid grid-cols-2 items-center gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
          {CLIENTES.map((c) => (
            <li key={c.nombre} className="flex h-16 items-center justify-center">
              {c.src ? (
                <img
                  src={c.src}
                  alt={c.nombre}
                  loading="lazy"
                  decoding="async"
                  className={`max-h-14 w-auto max-w-[140px] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 ${c.escala ?? ""}`}
                />
              ) : (
                <span className="text-center font-display text-[15px] font-extrabold uppercase leading-tight tracking-[0.04em] text-gris">
                  {c.nombre}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
