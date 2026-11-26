import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });
/** Serif fina para los acentos en cursiva (criterio «web inmersiva»: sans fina + serif). */
const serif = Instrument_Serif({ variable: "--font-instrument", weight: "400", style: ["normal", "italic"], subsets: ["latin", "latin-ext"] });

/** Clases que cargan las tres fuentes como variables CSS (chino, japonés y coreano usan las del sistema; ver globals.css). */
export const FUENTES = `${geistSans.variable} ${geistMono.variable} ${serif.variable}`;
