import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifiesto from "@/components/Manifiesto";
import Trabajo from "@/components/Trabajo";
import Herramientas from "@/components/Herramientas";
import SobreMi from "@/components/SobreMi";
import Contacto from "@/components/Contacto";
import Fichas from "@/components/Fichas";
import Motion from "@/components/Motion";
import Interacciones from "@/components/Interacciones";
import { GITHUB, LINKEDIN, SITE_URL } from "@/data/contenido";
import { IDIOMAS, esIdioma } from "@/i18n/config";
import { diccionario } from "@/i18n";
import { proyectos } from "@/lib/proyectos";

/** Orden: portada → qué hago → trabajo → herramientas → quién soy → contacto. */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();
  const t = diccionario(lang);

  /** Datos estructurados (schema.org) para buscadores. Sin email ni teléfono. */
  const persona = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Zexu Guo",
    jobTitle: t.meta.puesto,
    url: `${SITE_URL}/${lang}`,
    inLanguage: IDIOMAS[lang].html,
    address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
    sameAs: [GITHUB, LINKEDIN],
    knowsAbout: ["Java", "C", "JavaScript", "Python", "Next.js", "PostgreSQL"],
  }).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: persona }} />
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-papel focus:px-4 focus:py-2 focus:text-sm focus:text-tinta">
        {t.ui.saltar}
      </a>
      <Nav t={t} idioma={lang} />
      <main id="contenido">
        <Hero t={t} />
        <Manifiesto t={t} idioma={lang} />
        <Trabajo t={t} />
        <Herramientas t={t} />
        <SobreMi t={t} />
      </main>
      <Contacto t={t} idioma={lang} />
      <Fichas proyectos={proyectos(t)} t={{ caso: t.ui.caso, verEnVivo: t.ui.verEnVivo, cerrar: t.ui.cerrar }} />
      <Motion />
      <Interacciones />
    </>
  );
}
