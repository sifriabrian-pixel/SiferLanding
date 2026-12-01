import type { Metadata, Viewport } from "next";
import { Montserrat, Poppins } from "next/font/google";
import { Analytics } from "@/components/Analytics";
import { MotionProvider } from "@/components/MotionProvider";
import { INSTAGRAM_URL, LINKEDIN_URL } from "@/content/config";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const TITLE = "Sifer | Agentes de IA de WhatsApp para inmobiliarias";
const DESCRIPTION =
  "Sifer contesta al instante cada lead de portales y WhatsApp, le escribe primero a quien deja un formulario y lo sigue hasta la visita. Para inmobiliarias de LATAM.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: "/",
    siteName: "Sifer",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-sifer.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-sifer.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1B2A",
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sifer",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  description: DESCRIPTION,
  sameAs: [LINKEDIN_URL, INSTAGRAM_URL],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${montserrat.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que hay JS antes de pintar: así las entradas animadas no esconden nada sin JS */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
