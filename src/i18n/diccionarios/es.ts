import type { Diccionario } from "../tipos";

/** Textos originales (español). Salen de las notas de zexu; sin datos personales. */
const es: Diccionario = {
  meta: {
    titulo: "Zexu Guo — Portfolio",
    descripcion:
      "Zexu Guo, desarrollador junior en Barcelona (DAM y 42). Aplicaciones web, bases de datos y herramientas para pequeños negocios. Busco prácticas o primer puesto junior en remoto.",
    descripcionCorta: "Desarrollador junior: aplicaciones web, bases de datos y herramientas para pequeños negocios.",
    sitio: "Portfolio de Zexu Guo",
    ogAlt: "Portfolio de Zexu Guo, desarrollador junior",
    puesto: "Desarrollador junior",
  },
  ui: {
    saltar: "Saltar al contenido",
    navPrincipal: "Principal",
    nav: { trabajo: "Trabajo", sobreMi: "Sobre mí", contacto: "Contacto" },
    idioma: "Idioma",
    disponible: "Disponible",
    verTrabajo: "Ver trabajo",
    heroFrase: "Desarrollador junior. Hago *aplicaciones web* de la base de datos a la pantalla.",
    queHago: "(01) — Qué hago",
    trabajoTitulo: "Trabajo *seleccionado*",
    verEnVivo: "Ver proyecto en vivo",
    abrir: "Abrir ↗",
    abrirEn: "Abrir {titulo} en una pestaña nueva",
    casoEstudio: "Caso de estudio",
    caso: { problema: "Problema", hice: "Qué hice", reto: "Reto técnico", resultado: "Resultado" },
    tambien: "También",
    herramientasTitulo: "Con qué *trabajo*",
    formacion: "Formación",
    sobreTitulo: "Quién hay *detrás*",
    sobreFrase: "Del hardware y las redes *al software.*",
    fuera: "Fuera de la pantalla",
    ahoraMismo: "Ahora mismo",
    actualizado: "Actualizado en {fecha}",
    hackathonsFrase: "Aprendo mejor *con un plazo* y un equipo: por eso voy a hackathons.",
    arrastra: "Arrastra",
    siguienteFoto: "Siguiente foto",
    contactoBusco: "Busco prácticas o un primer puesto junior en remoto",
    hablamos: "¿*Hablamos*?",
    escribir: "Escribir",
    copiarEmail: "Copiar email",
    copiado: "Copiado ✓",
    guardarContacto: "Guardar contacto",
    volverArriba: "Volver arriba ↑",
    noEncontrado: {
      codigo: "Error 404",
      titulo: "Esta página no existe",
      texto: "Puede que el enlace esté mal escrito o que la página se haya movido. Todo el portfolio está en la portada.",
      volver: "Volver a la portada",
    },
  },
  presentacion: { rol: "Desarrollador junior · Barcelona" },
  manifiesto:
    "Construyo aplicaciones web y herramientas *para pequeños negocios,* de la base de datos a la pantalla. Aprendo en *42 Barcelona* y en DAM, y casi todo lo que sé lo he aprendido *construyendo cosas que se usan.*",
  cifras: ["proyectos con caso de estudio", "hackathons en 2026–2027", "tests automáticos en mis proyectos", "funciones de C en Libft (42)"],
  tecnico: {
    intro:
      "Empecé por el hardware y las redes y fui acabando en el software, así que me manejo igual con una base de datos que con un servidor Linux. Casi todo lo que sé lo he aprendido montando proyectos reales.",
    stack: [
      { grupo: "Lenguajes", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML y CSS"] },
      { grupo: "Web", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "Datos y nube", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy y pandas", "Vercel"] },
      { grupo: "Sistemas y herramientas", items: ["Linux", "Shell", "Git y GitHub", "APIs REST", "Ollama (IA local)"] },
    ],
    formacion: [
      {
        titulo: "DAM · Desarrollo de Aplicaciones Multiplataforma",
        lugar: "ITIC Barcelona · 1.er curso, en marcha",
        texto: "Programación, bases de datos, sistemas informáticos, lenguajes de marcas, gestión empresarial (ERP/CRM) e inglés profesional.",
      },
      {
        titulo: "42 Barcelona",
        lugar: "Escuela de programación · en marcha",
        texto: "No hay profesores ni horarios: se aprende haciendo proyectos y corrigiéndose entre estudiantes. Piscine de Shell y C terminada y Libft hecha (43 funciones de la librería estándar de C).",
      },
      {
        titulo: "SMX · Sistemas Microinformáticos y Redes",
        lugar: "Escola del Treball · ciclo medio",
        texto: "Montaje y mantenimiento de equipos, redes, sistemas operativos y seguridad informática.",
      },
    ],
    hackathons:
      "Hackathons: NASA Space Apps Challenge 2026 con el equipo Logos (Terra Vista) y More Than A Hack 2027 de Talent Arena con el equipo Kronos.",
  },
  sobreMi: {
    texto:
      "Soy Zexu, de Barcelona. Entré en la informática por el hardware y las redes y he ido acabando en el software. He trabajado como técnico de soporte y de sistemas, en Barcelona y en Portugal (Erasmus). Me gusta aprender construyendo cosas que se puedan usar.",
    intereses: [
      { titulo: "Escalada", texto: "Rocódromo y bloque." },
      { titulo: "Juegos de gestión y construcción", texto: "Factorio, Cities: Skylines, Kerbal Space Program." },
      { titulo: "Manga, anime y cine", texto: "Y mucha música." },
      { titulo: "Deporte", texto: "Entreno para triatlón: gimnasio, running y ciclismo." },
    ],
    ahora: [
      "Terminando Libft y preparando su defensa en 42.",
      "Cursando 1.º de DAM: programación, bases de datos y sistemas.",
      "Puliendo este portfolio y mis proyectos (plataforma educativa y vídeo automático).",
      "Acabo de hacer mi primer hackathon: NASA Space Apps Challenge 2026, con el equipo Logos.",
      "Entregando Kronos, el reto de More Than A Hack 2027 (Talent Arena).",
    ],
    fecha: "noviembre de 2026",
  },
  fotos: {
    perfil: { alt: "Retrato de Zexu Guo sonriendo, sobre fondo claro", pie: "Zexu Guo, Barcelona" },
    eventoRetrato: { alt: "Zexu Guo con los brazos cruzados en un evento tecnológico", pie: "En un evento tecnológico, Barcelona" },
    evento: { alt: "Zexu Guo con los brazos cruzados en un evento tecnológico", pie: "En un evento tecnológico, Barcelona" },
    pitch: {
      alt: "Zexu Guo presentando con micrófono, junto a su equipo, ante el público de un hackathon",
      pie: "Presentando con el equipo Logos · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "Hackathon de la NASA con el equipo Logos: dónde ensayar en la Tierra una misión concreta a la Luna o a Marte.",
      stack: ["Next.js", "TypeScript", "Three.js", "Datos de la NASA"],
      alt: "La Tierra con la Luna al lado y lugares análogos numerados; a la izquierda, el texto de la misión",
      nota: "Portada con la captura de la web publicada",
      caso: {
        problema: "Los mapas de análogos preguntan qué lugar se parece a la Luna. Nosotros preguntamos dónde se puede ensayar una misión concreta.",
        hice: "En un equipo de cinco: web con globo 3D, cuatro misiones sacadas de campañas reales, cada lugar puntuado condición a condición y un modo para planificar una base sobre terreno real.",
        reto: "Que cada número diga de dónde sale y separar lo validado con campañas reales de lo que solo está calculado.",
        resultado: "Entregado a tiempo y publicado, con 19 regiones nuevas propuestas para investigar. No ganamos, pero nos llevamos el proyecto.",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027 (Talent Arena)",
      resumen: "Dice, fotograma a fotograma, qué equipo tiene el balón a partir del tracking de un partido de fútbol.",
      stack: ["Python", "NumPy", "pandas", "Modelos de Markov"],
      alt: "Portada de Kronos: campo de fútbol en perspectiva con jugadores rojos y azules y el balón",
      nota: "Portada: ilustración del campo a partir de un partido de datos abiertos (SkillCorner), no del reto",
      caso: {
        problema: "Un partido entero, 199.319 fotogramas, y el balón no se detecta el 41 % del tiempo.",
        hice: "Un modelo oculto de Markov de tres estados (local, visitante, balón parado) decodificado con Viterbi, con tres pistas: cercanía al balón, forma de los equipos y señales de balón parado.",
        reto: "Ajustar los 12 parámetros solo con otros partidos, sin usar ninguna etiqueta del partido del reto.",
        resultado: "En 10 partidos reservados, la métrica del reto (spellF1) pasa de 0,408 a 0,528. Entrega el 17 de noviembre.",
      },
    },
    granja: {
      nombre: "Plataforma educativa de programación",
      resumen: "Juego para aprender Java y C programando un dron granjero. El código se compila de verdad.",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "Pantalla de entrada de la plataforma: mapa de islas con 10 mundos y formulario para crear cuenta",
      nota: "Portada con la captura de la pantalla pública de entrada",
      caso: {
        problema: "Practicar Java y C sin instalar nada y con corrección parecida a la de 42.",
        hice: "Editor en el navegador, 40 niveles en 10 mundos, cuentas, partida en la nube y liga semanal.",
        reto: "Ejecutar código ajeno sin riesgo y con una cuota gratuita compartida: usuario sin privilegios, cola y límites de ejecuciones por persona.",
        resultado: "Desplegada, con 30 tests automáticos pasando. Falta probarla con una clase real.",
      },
    },
    "crm-leads": {
      nombre: "CRM de captación de leads",
      resumen: "Herramienta para encontrar negocios locales sin web, puntuarlos y llevarlos por un embudo de ventas.",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "Esquema: búsqueda de negocios, puntuación del lead, embudo de ventas, agenda y facturas",
      nota: "Esquema de funcionamiento (sin datos reales)",
      caso: {
        problema: "Buscar negocios locales sin web y hacerles seguimiento era un trabajo manual y disperso.",
        hice: "Buscador sobre datos abiertos de OpenStreetMap, puntuación de leads, embudo de ventas, agenda y facturas.",
        reto: "Hacerlo sin framework ni npm (HTML y JavaScript con funciones serverless) y guardar los datos en Redis en producción o en ficheros en local.",
        resultado: "Funciona en local; todavía sin clientes reales. Siguiente paso: verificar producción y endurecer la API.",
      },
    },
    "taller-crm": {
      nombre: "CRM para talleres de reparación",
      resumen: "Clientes, reparaciones, pagos, resguardo con QR y seguimiento público para el cliente. Multi-taller.",
      stack: ["Next.js", "React", "Supabase"],
      alt: "Esquema: clientes y reparaciones, pagos, resguardo con QR y seguimiento público",
      nota: "Esquema de funcionamiento (sin datos reales)",
      caso: {
        problema: "Un taller necesita controlar clientes, reparaciones y cobros sin hojas de cálculo.",
        hice: "Fichas de cliente y reparación, presupuesto, pagos y deuda, resguardo imprimible con QR y una página pública de seguimiento.",
      },
    },
    trading: {
      nombre: "Bot de trading algorítmico (cuenta demo)",
      resumen: "Un modelo de lenguaje propone operaciones y una capa de riesgo escrita en código las valida. Solo dinero ficticio.",
      stack: ["Python", "OKX API", "Claude API", "Tests"],
      alt: "Esquema: datos de mercado, propuesta del LLM, capa de riesgo en código y orden en cuenta demo",
      nota: "Esquema de funcionamiento (sin operaciones ni saldos)",
      caso: {
        problema: "Usar un modelo de lenguaje en decisiones de inversión sin que pueda arriesgar de más.",
        hice: "El LLM propone y las reglas de riesgo en código validan cada orden. El programa rechaza cualquier cuenta que no sea demo.",
        reto: "Que la cartera local coincida siempre con la del exchange: reconciliación automática y alertas de estado.",
        resultado: "170 tests automáticos. Los resultados en demo son una muestra pequeña y no concluyentes.",
      },
    },
    videos: {
      nombre: "Pipeline de vídeo automatizado con IA",
      resumen: "Prototipo que genera vídeos verticales de 60–75 s con un personaje 3D propio: guion, voz, escenas y render.",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "Tres fotogramas de un vídeo de animación 3D con un personaje de gorra naranja en un tren",
      nota: "Portada con fotogramas de un vídeo generado por el propio pipeline",
      caso: {
        problema: "Producir vídeos cortos verticales sin gastar en herramientas de pago.",
        hice: "Un flujo de guion, voz, escenas 3D con un personaje propio y render automático.",
        reto: "Mantener sincronizados voz, subtítulos y animación.",
        resultado: "Primer vídeo completo de 70 s generado de principio a fin; sin publicar y con detalles por pulir.",
      },
    },
  },
  tambien: [
    "Agenda web personal (privada): calendario, hábitos y recuerdos con Next.js, Prisma y Supabase; 105 tests.",
    "IA local con Ollama: modelos Qwen de 3B y 7B en mi equipo, con un personaje definido con Modelfile.",
    "La Tierra ahora mismo: mapa con eventos de la NASA (API EONET), práctica para hackathons.",
  ],
};

export default es;
