/* eslint-disable @next/next/no-img-element */
/**
 * GENERADOR DE PORTADAS (solo en desarrollo; en producción da 404).
 * Dibuja la portada de cada proyecto a 1600×1000 para fotografiarla con Chromium:
 *   chromium --headless=new --hide-scrollbars --window-size=1600,1000 --virtual-time-budget=4000 \
 *     --screenshot=portada.png "http://localhost:3000/portadas?p=<clave>"
 *   magick portada.png -resize 1280x800 -attenuate 0.25 +noise Gaussian -quality 80 public/proyectos/portada-<clave>.webp
 * Claves: terra-vista, kronos, granja, crm-leads, taller-crm, trading, videos.
 */
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { robots: { index: false } };

type Portada = { meta: string; titulo: ReactNode; stack: string; color: string; visual: ReactNode };

const navegador = (src: string, pos = "top") => (
  <div className="absolute -right-24 top-[300px] w-[1120px] [perspective:2400px]">
    <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#141413] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.9)] [transform:rotateY(-16deg)_rotateX(8deg)_rotateZ(1deg)]">
      <div className="flex h-10 items-center gap-2 border-b border-white/10 px-4">
        <span className="h-3 w-3 rounded-full bg-white/15" /><span className="h-3 w-3 rounded-full bg-white/15" /><span className="h-3 w-3 rounded-full bg-white/15" />
      </div>
      <img src={src} alt="" className="block aspect-[16/10] w-full object-cover" style={{ objectPosition: pos }} />
    </div>
  </div>
);

const flujo = (pasos: [string, string][], color: string) => (
  <div className="absolute right-[90px] top-[150px] w-[700px] [perspective:2000px]">
    <ol className="relative space-y-5 [transform:rotateY(-14deg)_rotateX(6deg)]">
      <span className="absolute bottom-10 left-[47px] top-10 w-px" style={{ background: `linear-gradient(${color}, transparent)` }} />
      {pasos.map(([t, d], i) => (
        <li key={t} className="relative flex items-center gap-7 rounded-[22px] border border-white/10 bg-[#161615]/90 px-7 py-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-sm text-black" style={{ background: color }}>{String(i + 1).padStart(2, "0")}</span>
          <span>
            <span className="block text-[30px] font-light tracking-[-0.02em] text-[#f1efe9]">{t}</span>
            <span className="mt-1 block text-[18px] text-[#8d8a83]">{d}</span>
          </span>
        </li>
      ))}
    </ol>
  </div>
);

// Kronos: ilustración del campo (posiciones aproximadas a un fotograma de datos abiertos)
const ROJOS = [[52, 46], [58, 30], [62, 52], [66, 40], [70, 22], [72, 58], [76, 34], [80, 48], [84, 28], [88, 40], [99, 34]];
const AZULES = [[6, 34], [22, 20], [24, 46], [30, 32], [36, 54], [40, 14], [44, 38], [48, 24], [54, 60], [58, 8], [64, 64]];
const campo = (
  <div className="absolute right-[80px] top-[190px] w-[860px] [perspective:2200px]">
    <div className="[transform:rotateX(38deg)_rotateZ(-8deg)]">
      <svg viewBox="-4 -4 113 76" className="w-full drop-shadow-[0_50px_60px_rgba(0,0,0,0.8)]">
        <rect x="-4" y="-4" width="113" height="76" rx="3" fill="#0f2419" />
        <g fill="none" stroke="rgb(255 255 255 / 0.28)" strokeWidth="0.35">
          <rect x="0" y="0" width="105" height="68" />
          <line x1="52.5" y1="0" x2="52.5" y2="68" />
          <circle cx="52.5" cy="34" r="9.15" />
          <rect x="0" y="13.85" width="16.5" height="40.3" /><rect x="88.5" y="13.85" width="16.5" height="40.3" />
        </g>
        {ROJOS.map(([x, y], i) => <circle key={"r" + i} cx={x} cy={y} r="1.35" fill="#ff5a4f" />)}
        {AZULES.map(([x, y], i) => <circle key={"a" + i} cx={x} cy={y} r="1.35" fill="#4a8dff" />)}
        <circle cx="55" cy="36" r="0.9" fill="#fff" />
        <circle cx="55" cy="36" r="3.2" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.3" />
      </svg>
    </div>
  </div>
);

const moviles = (
  <div className="absolute right-[50px] top-[200px] flex scale-[0.9] [perspective:2000px]">
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        className="-ml-16 h-[640px] w-[340px] overflow-hidden rounded-[44px] border-[6px] border-[#1d1d1b] bg-black shadow-[0_50px_100px_-30px_rgba(0,0,0,0.95)] first:ml-0"
        style={{ transform: `rotateY(-18deg) rotateZ(${(i - 1) * 4}deg) translateY(${Math.abs(i - 1) * 30}px)`, zIndex: i === 1 ? 2 : 1 }}
      >
        <img src="/proyectos/videos.webp" alt="" className="h-full max-w-none" style={{ width: "300%", objectFit: "cover", transform: `translateX(-${i * 33.33}%)` }} />
      </div>
    ))}
  </div>
);

const P: Record<string, Portada> = {
  "terra-vista": {
    meta: "NASA Space Apps Challenge 2026", color: "#4a7dff", stack: "Next.js · TypeScript · Three.js · Datos de la NASA",
    titulo: <>Terra <span className="acento">Vista</span></>, visual: navegador("/proyectos/terra-vista.webp"),
  },
  kronos: {
    meta: "More Than A Hack 2027 · Talent Arena", color: "#2fbf71", stack: "Python · NumPy · pandas · Modelos de Markov",
    titulo: <>Kro<span className="acento">nos</span></>, visual: campo,
  },
  granja: {
    meta: "Plataforma educativa", color: "#f2b13c", stack: "JavaScript · Three.js · Postgres · Vercel",
    titulo: <>Granja del <span className="acento">Código</span></>, visual: navegador("/proyectos/granja.webp", "left"),
  },
  "crm-leads": {
    meta: "Herramienta para negocios", color: "#ff6a4d", stack: "JavaScript · Vercel Functions · Redis · OpenStreetMap",
    titulo: <>CRM de <span className="acento">leads</span></>,
    visual: flujo([["Búsqueda de negocios", "Datos abiertos de OpenStreetMap"], ["Puntuación del lead", "Prioriza los negocios sin web"], ["Embudo de ventas", "Nuevo → contactado → ganado"], ["Agenda y facturas", "Todo el seguimiento en un sitio"]], "#ff6a4d"),
  },
  "taller-crm": {
    meta: "Herramienta para negocios", color: "#a98bff", stack: "Next.js · React · Supabase",
    titulo: <>CRM para <span className="acento">talleres</span></>,
    visual: flujo([["Clientes y reparaciones", "Ficha de cada dispositivo"], ["Pagos y deuda", "Cobros por reparación"], ["Resguardo con QR", "Comprobante imprimible"], ["Seguimiento público", "El cliente consulta su reparación"]], "#a98bff"),
  },
  trading: {
    meta: "Cuenta demo · dinero ficticio", color: "#22c3a6", stack: "Python · OKX API · Claude API · 170 tests",
    titulo: <>Bot de <span className="acento">trading</span></>,
    visual: flujo([["Datos de mercado", "BTC, ETH y SOL desde OKX"], ["Propuesta del LLM", "Analiza y propone una operación"], ["Capa de riesgo", "Reglas en código que no se saltan"], ["Orden en demo", "Rechaza cualquier cuenta real"]], "#22c3a6"),
  },
  videos: {
    meta: "Prototipo con IA", color: "#ff8a3d", stack: "Three.js · Remotion · Python",
    titulo: <>Vídeo <span className="acento">automático</span></>, visual: moviles,
  },
};

export default async function Portadas({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { p = "terra-vista" } = await searchParams;
  const d = P[p] ?? P["terra-vista"];
  return (
    <>
    <style>{"nextjs-portal{display:none!important}"}</style>
      <div className="fixed inset-0 z-[100] overflow-hidden bg-[#0e0e0d]" style={{ width: 1600, height: 1000 } as CSSProperties}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(60% 70% at 72% 62%, ${d.color}70, transparent 70%), radial-gradient(45% 45% at 8% 100%, ${d.color}30, transparent 70%)` }} />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgb(255_255_255/0.5)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.5)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(70%_70%_at_70%_55%,black,transparent)]" />
      {d.visual}
      <div className="absolute left-[90px] top-[90px] max-w-[640px]">
        <p className="font-mono text-[17px] uppercase tracking-[0.14em]" style={{ color: d.color }}>{d.meta}</p>
        <h1 className="mt-7 text-[124px] font-light leading-[0.9] tracking-[-0.05em] text-[#f1efe9]">{d.titulo}</h1>
      </div>
      <p className="absolute bottom-[80px] left-[90px] font-mono text-[17px] text-[#8d8a83]">{d.stack}</p>
    </div>
    </>
  );
}
