import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/data/contenido";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
/** Serif fina para los acentos en cursiva (criterio «web inmersiva»: sans fina + serif). */
const serif = Instrument_Serif({ variable: "--font-instrument", weight: "400", style: ["normal", "italic"], subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Zexu Guo — Portfolio",
  description:
    "Zexu Guo, desarrollador junior en Barcelona (DAM y 42). Aplicaciones web, bases de datos y herramientas para pequeños negocios. Busco prácticas o primer puesto junior en remoto.",
  openGraph: {
    title: "Zexu Guo — Portfolio",
    description:
      "Desarrollador junior: aplicaciones web, bases de datos y herramientas para pequeños negocios. Busco prácticas o primer puesto junior en remoto.",
    siteName: "Portfolio de Zexu Guo",
    locale: "es_ES",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Portfolio de Zexu Guo, desarrollador junior" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zexu Guo — Portfolio",
    description: "Desarrollador junior: aplicaciones web, bases de datos y herramientas para pequeños negocios.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0b0b0a",
  // pinta bajo la muesca del iPhone; el menú se aparta con env(safe-area-inset-*)
  viewportFit: "cover",
};

/**
 * Antes de pintar: si se permite movimiento, marca <html class="motion"> para que la entrada
 * empiece oculta (sin parpadeo). Red de seguridad: a los 4 s se quita aunque GSAP no llegue.
 */
const PREPARAR_MOVIMIENTO = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion');setTimeout(function(){d.classList.remove('motion')},4000)}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREPARAR_MOVIMIENTO }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
