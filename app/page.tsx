import { HiloDelLead } from "@/components/HiloDelLead";
import { AntesDespues } from "@/components/sections/AntesDespues";
import { Calculadora } from "@/components/sections/Calculadora";
import { Clientes } from "@/components/sections/Clientes";
import { ComoFunciona } from "@/components/sections/ComoFunciona";
import { CTAFinal } from "@/components/sections/CTAFinal";
import { Diferencia } from "@/components/sections/Diferencia";
import { FAQ } from "@/components/sections/FAQ";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";
import { Footer } from "@/components/sections/Footer";
import { Franquicias } from "@/components/sections/Franquicias";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Panel } from "@/components/sections/Panel";
import { Piloto } from "@/components/sections/Piloto";
import { Precios } from "@/components/sections/Precios";
import { Problema } from "@/components/sections/Problema";
import { Solucion } from "@/components/sections/Solucion";
import { Testimonios } from "@/components/sections/Testimonios";
import { FAQ as FAQ_ITEMS } from "@/content/faq";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((i) => ({
    "@type": "Question",
    name: i.pregunta,
    acceptedAnswer: { "@type": "Answer", text: i.respuesta },
  })),
};

export default function Home() {
  return (
    <>
      <a
        href="#problema"
        className="sr-only z-[60] rounded-full bg-azul px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>
      <Header />
      <main className="relative">
        <Hero />
        <Problema />
        <Calculadora />
        <Solucion />
        <ComoFunciona />
        <Diferencia />
        <Panel />
        <Franquicias />
        <AntesDespues />
        <Clientes />
        <Testimonios />
        <Precios />
        <Piloto />
        <FAQ />
        <CTAFinal />
        <HiloDelLead />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
