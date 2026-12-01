/* eslint-disable @next/next/no-img-element -- web estática exportada: imágenes sin optimizador */

const LOGOS = [
  { src: "/assets/logos/remaxforum.png", alt: "RE/MAX Forum" },
  { src: "/assets/logos/c21seven.jpeg", alt: "Century 21 Seven" },
  { src: "/assets/logos/forja.jpg", alt: "Forja Propiedades" },
  { src: "/assets/logos/allegralogo.png", alt: "Allegra Casa Inmobiliaria" },
  { src: "/assets/logos/remaximpacta.webp", alt: "RE/MAX Impacta" },
  { src: "/assets/logos/remaxdiamond.png", alt: "RE/MAX Diamond" },
];

export function Clientes() {
  return (
    <section id="clientes" aria-labelledby="clientes-titulo" data-tone="light" className="border-y border-texto/10 bg-white py-12 md:py-14">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <h2 id="clientes-titulo" className="eyebrow text-center text-gris">
          Inmobiliarias de la región que ya trabajan con Sifer
        </h2>
        <ul className="mt-8 grid grid-cols-3 items-center gap-6 md:grid-cols-6">
          {LOGOS.map((l) => (
            <li key={l.alt} className="flex h-16 items-center justify-center">
              <img
                src={l.src}
                alt={l.alt}
                loading="lazy"
                decoding="async"
                className="max-h-14 w-auto max-w-[120px] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
