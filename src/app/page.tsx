import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifiesto from "@/components/Manifiesto";
import Trabajo from "@/components/Trabajo";
import Herramientas from "@/components/Herramientas";
import SobreMi from "@/components/SobreMi";
import Contacto from "@/components/Contacto";
import Motion from "@/components/Motion";
import Interacciones from "@/components/Interacciones";
import { GITHUB, LINKEDIN, SITE_URL } from "@/data/contenido";

/** Datos estructurados (schema.org) para buscadores. Sin email ni teléfono. */
const PERSONA = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zexu Guo",
  jobTitle: "Desarrollador junior",
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
  sameAs: [GITHUB, LINKEDIN],
  knowsAbout: ["Java", "C", "JavaScript", "Python", "Next.js", "PostgreSQL"],
}).replace(/</g, "\\u003c");

/** Orden: portada → qué hago → trabajo → herramientas → quién soy → contacto. */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: PERSONA }} />
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-papel focus:px-4 focus:py-2 focus:text-sm focus:text-tinta">
        Saltar al contenido
      </a>
      <Nav />
      <main id="contenido">
        <Hero />
        <Manifiesto />
        <Trabajo />
        <Herramientas />
        <SobreMi />
      </main>
      <Contacto />
      <Motion />
      <Interacciones />
    </>
  );
}
