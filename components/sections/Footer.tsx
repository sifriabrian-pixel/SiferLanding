import { Mail, MessageCircle } from "lucide-react";
import { IconoInstagram, IconoLinkedin } from "@/components/ui/IconosMarca";
import { INSTAGRAM_URL, LINKEDIN_URL, MAIL } from "@/content/config";
import { Logo } from "@/components/ui/Logo";
import { buildWaLink, waMensaje } from "@/lib/site";
import { Anio } from "./Anio";

const LINKS = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#franquicias", label: "Para franquicias" },
  { href: "#precios", label: "Precios" },
  { href: "#testimonios", label: "Casos" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  const contacto = [
    { href: `mailto:${MAIL}`, label: MAIL, icono: Mail },
    { href: buildWaLink(waMensaje("E", "footer")), label: "WhatsApp", icono: MessageCircle, externo: true },
    { href: LINKEDIN_URL, label: "LinkedIn", icono: IconoLinkedin, externo: true },
    { href: INSTAGRAM_URL, label: "Instagram", icono: IconoInstagram, externo: true },
  ];

  return (
    <footer id="footer" data-tone="dark" className="bg-navy-deep py-14 text-white">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo />
            <p className="mt-3 max-w-[24rem] text-[15px] text-white/55">Agentes de IA de WhatsApp para inmobiliarias.</p>
          </div>
          <nav aria-label="Pie de página">
            <ul className="flex flex-col gap-2.5 text-[15px] text-white/60">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-col gap-2.5 text-[15px] text-white/60">
            {contacto.map((c) => {
              const Icon = c.icono;
              return (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-6 items-center gap-2 hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {c.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/50 md:flex-row md:justify-between">
          <p>
            © <Anio /> Sifer. Todos los derechos reservados.
          </p>
          <p>WhatsApp es una marca de Meta Platforms, Inc. Sifer no está afiliado a Meta.</p>
        </div>
      </div>
    </footer>
  );
}
