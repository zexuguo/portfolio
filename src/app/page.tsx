import Hero from "@/components/Hero";
import Tecnico from "@/components/Tecnico";
import Proyectos from "@/components/Proyectos";
import SobreMi from "@/components/SobreMi";
import Contacto from "@/components/Contacto";
import IndiceTopicos from "@/components/IndiceTopicos";
import SwarmCursors from "@/components/SwarmCursors";
import ParadasScroll from "@/components/ParadasScroll";
import { CV_URL, GITHUB, LINKEDIN, SITE_URL } from "@/data/contenido";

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

const link = "inline-flex min-h-11 items-center opacity-70 hover:opacity-100 transition-opacity";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-neutral-50 dark:bg-neutral-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: PERSONA }} />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Saltar al contenido
      </a>
      <SwarmCursors />
      <ParadasScroll />
      <IndiceTopicos />
      {/* Menú flotante sin barra; mix-blend-difference lo mantiene legible sobre claro y oscuro */}
      <header className="fixed left-0 right-0 top-0 z-20 flex items-center justify-between px-4 py-2 text-white mix-blend-difference sm:px-6 md:px-10">
        <a href="#presentacion" className="inline-flex min-h-11 items-center text-sm font-semibold tracking-tight">Zexu Guo</a>
        <nav aria-label="Principal" className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.08em] sm:gap-6 sm:tracking-[0.15em]">
          <a href="#proyectos" className={`${link} hidden min-[400px]:inline-flex`}>Proyectos</a>
          {CV_URL && <a href={CV_URL} className={link}>CV</a>}
          <a href="#contacto" className={link}>Contacto</a>
        </nav>
      </header>
      <main id="contenido" className="flex-1">
        <Hero />
        <Tecnico />
        <Proyectos />
        <SobreMi />
      </main>
      <Contacto />
    </div>
  );
}
