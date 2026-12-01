"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { cn } from "@/components/ui/cn";

export const NAV_LINKS = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#franquicias", label: "Para franquicias" },
  { href: "#panel", label: "Panel" },
  { href: "#precios", label: "Precios" },
  { href: "#testimonios", label: "Casos" },
  { href: "#faq", label: "FAQ" },
];

/** Header fijo que se compacta al hacer scroll. */
export function Header() {
  const [compacto, setCompacto] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompacto(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-tone="dark"
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        compacto ? "border-white/10 bg-navy/95" : "border-transparent bg-navy/70",
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-5 transition-[height] duration-300 md:px-8",
          compacto ? "h-[60px]" : "h-[76px]",
        )}
      >
        <a href="#inicio" aria-label="Sifer, ir al inicio" className="shrink-0">
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[14px] font-medium">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-white/70 transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <WhatsAppButton
          mensaje="A"
          origen="header"
          label="Agenda una demo"
          flecha={false}
          className={cn("whitespace-nowrap px-4 text-[14px] transition-[min-height] duration-300", compacto ? "min-h-10 py-2" : "min-h-11 py-2.5")}
        />
      </div>
    </header>
  );
}
