import type { IdProyecto } from "@/data/proyectos";

/**
 * Forma de un diccionario. Todos los idiomas cumplen esta interfaz: si falta un texto,
 * TypeScript da error al compilar (no se cuela una web a medio traducir).
 * Convención: lo que va entre *asteriscos* se pinta en serif cursiva (clase .acento).
 */
export interface Diccionario {
  meta: {
    titulo: string;
    descripcion: string;
    descripcionCorta: string;
    sitio: string;
    ogAlt: string;
    puesto: string;
  };
  ui: {
    saltar: string;
    navPrincipal: string;
    nav: { trabajo: string; sobreMi: string; contacto: string };
    idioma: string;
    disponible: string;
    verTrabajo: string;
    heroFrase: string;
    queHago: string;
    trabajoTitulo: string;
    verEnVivo: string;
    abrir: string;
    /** «Abrir {titulo} en una pestaña nueva» */
    abrirEn: string;
    casoEstudio: string;
    caso: { problema: string; hice: string; reto: string; resultado: string };
    tambien: string;
    herramientasTitulo: string;
    formacion: string;
    sobreTitulo: string;
    sobreFrase: string;
    fuera: string;
    ahoraMismo: string;
    /** «Actualizado en {fecha}» */
    actualizado: string;
    hackathonsFrase: string;
    arrastra: string;
    siguienteFoto: string;
    contactoBusco: string;
    hablamos: string;
    escribir: string;
    copiarEmail: string;
    copiado: string;
    guardarContacto: string;
    volverArriba: string;
    noEncontrado: { codigo: string; titulo: string; texto: string; volver: string };
  };
  presentacion: { rol: string };
  manifiesto: string;
  cifras: string[];
  tecnico: {
    intro: string;
    stack: { grupo: string; items: string[] }[];
    formacion: { titulo: string; lugar: string; texto: string }[];
    hackathons: string;
  };
  sobreMi: {
    texto: string;
    intereses: { titulo: string; texto: string }[];
    ahora: string[];
    fecha: string;
  };
  fotos: Record<"perfil" | "eventoRetrato" | "evento" | "pitch", { alt: string; pie: string }>;
  proyectos: Record<
    IdProyecto,
    {
      nombre: string;
      resumen: string;
      stack: string[];
      alt: string;
      nota: string;
      caso: { problema?: string; hice?: string; reto?: string; resultado?: string };
    }
  >;
  tambien: string[];
}
