/** Proyectos mostrados. Imágenes: una captura de una página pública, fotogramas propios y esquemas; sin datos reales. */
export interface Proyecto {
  nombre: string;
  resumen: string;
  stack: string[];
  imagen: string;
  alt: string;
  /** qué es la imagen (se muestra en pequeño bajo ella) */
  nota: string;
  href?: string;
  /** caso de estudio: solo hechos comprobados; los campos vacíos no se muestran */
  caso: { problema?: string; hice?: string; reto?: string; resultado?: string };
}

export const PROYECTOS: Proyecto[] = [
  {
    nombre: "Terra Vista · NASA Space Apps Challenge 2026",
    resumen: "Hackathon de la NASA con el equipo Logos: dónde ensayar en la Tierra una misión concreta a la Luna o a Marte.",
    stack: ["Next.js", "TypeScript", "Three.js", "Datos de la NASA"],
    imagen: "/proyectos/portada-terra-vista.webp",
    alt: "La Tierra con la Luna al lado y lugares análogos numerados; a la izquierda, el texto de la misión",
    nota: "Portada con la captura de la web publicada",
    href: "https://logos-space-apps-2026.vercel.app",
    caso: {
      problema: "Los mapas de análogos preguntan qué lugar se parece a la Luna. Nosotros preguntamos dónde se puede ensayar una misión concreta.",
      hice: "En un equipo de cinco: web con globo 3D, cuatro misiones sacadas de campañas reales, cada lugar puntuado condición a condición y un modo para planificar una base sobre terreno real.",
      reto: "Que cada número diga de dónde sale y separar lo validado con campañas reales de lo que solo está calculado.",
      resultado: "Entregado a tiempo y publicado, con 19 regiones nuevas propuestas para investigar. No ganamos, pero nos llevamos el proyecto.",
    },
  },
  {
    nombre: "Kronos · More Than A Hack 2027 (Talent Arena)",
    resumen: "Dice, fotograma a fotograma, qué equipo tiene el balón a partir del tracking de un partido de fútbol.",
    stack: ["Python", "NumPy", "pandas", "Modelos de Markov"],
    imagen: "/proyectos/portada-kronos.webp",
    alt: "Portada de Kronos: campo de fútbol en perspectiva con jugadores rojos y azules y el balón",
    nota: "Portada: ilustración del campo a partir de un partido de datos abiertos (SkillCorner), no del reto",
    caso: {
      problema: "Un partido entero, 199.319 fotogramas, y el balón no se detecta el 41 % del tiempo.",
      hice: "Un modelo oculto de Markov de tres estados (local, visitante, balón parado) decodificado con Viterbi, con tres pistas: cercanía al balón, forma de los equipos y señales de balón parado.",
      reto: "Ajustar los 12 parámetros solo con otros partidos, sin usar ninguna etiqueta del partido del reto.",
      resultado: "En 10 partidos reservados, la métrica del reto (spellF1) pasa de 0,408 a 0,528. Entrega el 17 de noviembre.",
    },
  },
  {
    nombre: "Plataforma educativa de programación",
    resumen: "Juego para aprender Java y C programando un dron granjero. El código se compila de verdad.",
    stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
    imagen: "/proyectos/portada-granja.webp",
    alt: "Pantalla de entrada de la plataforma: mapa de islas con 10 mundos y formulario para crear cuenta",
    nota: "Portada con la captura de la pantalla pública de entrada",
    href: "https://granja-codigo.vercel.app",
    caso: {
      problema: "Practicar Java y C sin instalar nada y con corrección parecida a la de 42.",
      hice: "Editor en el navegador, 40 niveles en 10 mundos, cuentas, partida en la nube y liga semanal.",
      reto: "Ejecutar código ajeno sin riesgo y con una cuota gratuita compartida: usuario sin privilegios, cola y límites de ejecuciones por persona.",
      resultado: "Desplegada, con 30 tests automáticos pasando. Falta probarla con una clase real.",
    },
  },
  {
    nombre: "CRM de captación de leads",
    resumen: "Herramienta para encontrar negocios locales sin web, puntuarlos y llevarlos por un embudo de ventas.",
    stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
    imagen: "/proyectos/portada-crm-leads.webp",
    alt: "Esquema: búsqueda de negocios, puntuación del lead, embudo de ventas, agenda y facturas",
    nota: "Esquema de funcionamiento (sin datos reales)",
    caso: {
      problema: "Buscar negocios locales sin web y hacerles seguimiento era un trabajo manual y disperso.",
      hice: "Buscador sobre datos abiertos de OpenStreetMap, puntuación de leads, embudo de ventas, agenda y facturas.",
      reto: "Hacerlo sin framework ni npm (HTML y JavaScript con funciones serverless) y guardar los datos en Redis en producción o en ficheros en local.",
      resultado: "Funciona en local; todavía sin clientes reales. Siguiente paso: verificar producción y endurecer la API.",
    },
  },
  {
    nombre: "CRM para talleres de reparación",
    resumen: "Clientes, reparaciones, pagos, resguardo con QR y seguimiento público para el cliente. Multi-taller.",
    stack: ["Next.js", "React", "Supabase"],
    imagen: "/proyectos/portada-taller-crm.webp",
    alt: "Esquema: clientes y reparaciones, pagos, resguardo con QR y seguimiento público",
    nota: "Esquema de funcionamiento (sin datos reales)",
    caso: {
      problema: "Un taller necesita controlar clientes, reparaciones y cobros sin hojas de cálculo.",
      hice: "Fichas de cliente y reparación, presupuesto, pagos y deuda, resguardo imprimible con QR y una página pública de seguimiento.",
    },
  },
  {
    nombre: "Bot de trading algorítmico (cuenta demo)",
    resumen: "Un modelo de lenguaje propone operaciones y una capa de riesgo escrita en código las valida. Solo dinero ficticio.",
    stack: ["Python", "OKX API", "Claude API", "Tests"],
    imagen: "/proyectos/portada-trading.webp",
    alt: "Esquema: datos de mercado, propuesta del LLM, capa de riesgo en código y orden en cuenta demo",
    nota: "Esquema de funcionamiento (sin operaciones ni saldos)",
    caso: {
      problema: "Usar un modelo de lenguaje en decisiones de inversión sin que pueda arriesgar de más.",
      hice: "El LLM propone y las reglas de riesgo en código validan cada orden. El programa rechaza cualquier cuenta que no sea demo.",
      reto: "Que la cartera local coincida siempre con la del exchange: reconciliación automática y alertas de estado.",
      resultado: "170 tests automáticos. Los resultados en demo son una muestra pequeña y no concluyentes.",
    },
  },
  {
    nombre: "Pipeline de vídeo automatizado con IA",
    resumen: "Prototipo que genera vídeos verticales de 60–75 s con un personaje 3D propio: guion, voz, escenas y render.",
    stack: ["Three.js", "Remotion", "Python"],
    imagen: "/proyectos/portada-videos.webp",
    alt: "Tres fotogramas de un vídeo de animación 3D con un personaje de gorra naranja en un tren",
    nota: "Portada con fotogramas de un vídeo generado por el propio pipeline",
    caso: {
      problema: "Producir vídeos cortos verticales sin gastar en herramientas de pago.",
      hice: "Un flujo de guion, voz, escenas 3D con un personaje propio y render automático.",
      reto: "Mantener sincronizados voz, subtítulos y animación.",
      resultado: "Primer vídeo completo de 70 s generado de principio a fin; sin publicar y con detalles por pulir.",
    },
  },
];

/** Proyectos secundarios: una línea cada uno, fuera del carrusel. */
export const TAMBIEN = [
  "Agenda web personal (privada): calendario, hábitos y recuerdos con Next.js, Prisma y Supabase; 105 tests.",
  "IA local con Ollama: modelos Qwen de 3B y 7B en mi equipo, con un personaje definido con Modelfile.",
  "La Tierra ahora mismo: mapa con eventos de la NASA (API EONET), práctica para hackathons.",
];
