import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { FUENTES } from "../fuentes";
import { SITE_URL } from "@/data/contenido";
import { CODIGOS, IDIOMAS, esIdioma } from "@/i18n/config";
import { diccionario } from "@/i18n";

/** Una página estática por idioma (/es, /en, /zh…); cualquier otro código da 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return CODIGOS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!esIdioma(lang)) return {};
  const t = diccionario(lang).meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: t.titulo,
    description: t.descripcion,
    // hreflang: le dice a Google que /es, /en, /zh… son la misma página en otro idioma
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(CODIGOS.map((c) => [IDIOMAS[c].html, `/${c}`])), "x-default": "/" },
    },
    openGraph: {
      title: t.titulo,
      description: t.descripcionCorta,
      siteName: t.sitio,
      locale: IDIOMAS[lang].og,
      alternateLocale: CODIGOS.filter((c) => c !== lang).map((c) => IDIOMAS[c].og),
      type: "website",
      url: `/${lang}`,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: t.ogAlt }],
    },
    twitter: { card: "summary_large_image", title: t.titulo, description: t.descripcionCorta, images: ["/og.png"] },
  };
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0b0b0a",
  // pinta bajo la muesca del iPhone; el menú se aparta con env(safe-area-inset-*)
  viewportFit: "cover",
};

/**
 * Antes de pintar: si se permite movimiento, marca <html class="motion"> para que la entrada
 * empiece oculta (sin parpadeo). Red de seguridad: a los 4 s se quita aunque GSAP no llegue.
 * «anima» se queda: activa la tira de proyectos (sin ella se ven en cuadrícula).
 */
const PREPARAR_MOVIMIENTO = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('motion','anima');setTimeout(function(){d.classList.remove('motion')},4000)}}catch(e){}})();`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();
  return (
    <html lang={IDIOMAS[lang].html} suppressHydrationWarning className={`${FUENTES} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREPARAR_MOVIMIENTO }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
