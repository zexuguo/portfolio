import type { Diccionario } from "../tipos";

/** English texts. */
const en: Diccionario = {
  meta: {
    titulo: "Zexu Guo — Portfolio",
    descripcion:
      "Zexu Guo, junior developer based in Barcelona (DAM and 42). Web apps, databases and tools for small businesses. Looking for an internship or a first remote junior role.",
    descripcionCorta: "Junior developer: web apps, databases and tools for small businesses.",
    sitio: "Zexu Guo's portfolio",
    ogAlt: "Portfolio of Zexu Guo, junior developer",
    puesto: "Junior developer",
  },
  ui: {
    saltar: "Skip to content",
    navPrincipal: "Main",
    nav: { trabajo: "Work", sobreMi: "About", contacto: "Contact" },
    idioma: "Language",
    disponible: "Available",
    verTrabajo: "See my work",
    heroFrase: "Junior developer. I build *web apps* from the database to the screen.",
    queHago: "(01) — What I do",
    trabajoTitulo: "*Selected* work",
    verEnVivo: "View live project",
    abrir: "Open ↗",
    abrirEn: "Open {titulo} in a new tab",
    casoEstudio: "Case study",
    caso: { problema: "Problem", hice: "What I did", reto: "Technical challenge", resultado: "Outcome" },
    tambien: "Also",
    herramientasTitulo: "What I *work with*",
    formacion: "Education",
    sobreTitulo: "The person *behind it*",
    sobreFrase: "From hardware and networks *to software.*",
    fuera: "Away from the screen",
    ahoraMismo: "Right now",
    actualizado: "Updated {fecha}",
    hackathonsFrase: "I learn best *with a deadline* and a team: that's why I go to hackathons.",
    arrastra: "Drag",
    siguienteFoto: "Next photo",
    contactoBusco: "Looking for an internship or a first remote junior role",
    hablamos: "Let's *talk*.",
    escribir: "Write to me",
    copiarEmail: "Copy email",
    copiado: "Copied ✓",
    guardarContacto: "Save contact",
    volverArriba: "Back to top ↑",
    noEncontrado: {
      codigo: "Error 404",
      titulo: "This page doesn't exist",
      texto: "The link may be mistyped or the page may have moved. The whole portfolio is on the home page.",
      volver: "Back to home",
    },
  },
  presentacion: { rol: "Junior developer · Barcelona" },
  manifiesto:
    "I build web apps and tools *for small businesses,* from the database to the screen. I'm studying at *42 Barcelona* and DAM, and most of what I know I've learned *by building things people actually use.*",
  cifras: ["projects with a case study", "hackathons in 2026–2027", "automated tests across my projects", "C functions in Libft (42)"],
  tecnico: {
    intro:
      "I started out with hardware and networks and gradually moved into software, so I'm just as comfortable with a database as with a Linux server. Most of what I know I've learned building real projects.",
    stack: [
      { grupo: "Languages", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML & CSS"] },
      { grupo: "Web", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "Data & cloud", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy & pandas", "Vercel"] },
      { grupo: "Systems & tools", items: ["Linux", "Shell", "Git & GitHub", "REST APIs", "Ollama (local AI)"] },
    ],
    formacion: [
      {
        titulo: "DAM · Cross-Platform Application Development",
        lugar: "ITIC Barcelona · 1st year, in progress",
        texto: "Programming, databases, computer systems, markup languages, business management (ERP/CRM) and professional English.",
      },
      {
        titulo: "42 Barcelona",
        lugar: "Coding school · in progress",
        texto: "No teachers, no timetables: you learn by building projects and peer-reviewing each other. Shell and C Piscine completed and Libft done (43 functions from the C standard library).",
      },
      {
        titulo: "SMX · Microcomputer Systems and Networks",
        lugar: "Escola del Treball · vocational diploma",
        texto: "Hardware assembly and maintenance, networking, operating systems and IT security.",
      },
    ],
    hackathons:
      "Hackathons: NASA Space Apps Challenge 2026 with team Logos (Terra Vista) and Talent Arena's More Than A Hack 2027 with team Kronos.",
  },
  sobreMi: {
    texto:
      "I'm Zexu, from Barcelona. I got into computing through hardware and networks and have gradually moved into software. I've worked as an IT support and systems technician in Barcelona and in Portugal (Erasmus). I like learning by building things people can use.",
    intereses: [
      { titulo: "Climbing", texto: "Indoor walls and bouldering." },
      { titulo: "Management and building games", texto: "Factorio, Cities: Skylines, Kerbal Space Program." },
      { titulo: "Manga, anime and film", texto: "And lots of music." },
      { titulo: "Sport", texto: "Training for triathlon: gym, running and cycling." },
    ],
    ahora: [
      "Finishing Libft and preparing its evaluation at 42.",
      "In my first year of DAM: programming, databases and systems.",
      "Polishing this portfolio and my projects (education platform and automated video).",
      "Just did my first hackathon: NASA Space Apps Challenge 2026, with team Logos.",
      "Submitting Kronos, the More Than A Hack 2027 challenge (Talent Arena).",
    ],
    fecha: "November 2026",
  },
  fotos: {
    perfil: { alt: "Portrait of Zexu Guo smiling, on a light background", pie: "Zexu Guo, Barcelona" },
    eventoRetrato: { alt: "Zexu Guo with arms crossed at a tech event", pie: "At a tech event, Barcelona" },
    evento: { alt: "Zexu Guo with arms crossed at a tech event", pie: "At a tech event, Barcelona" },
    pitch: {
      alt: "Zexu Guo presenting with a microphone, next to his team, in front of a hackathon audience",
      pie: "Pitching with team Logos · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "NASA hackathon with team Logos: where on Earth to rehearse a specific mission to the Moon or Mars.",
      stack: ["Next.js", "TypeScript", "Three.js", "NASA data"],
      alt: "Earth with the Moon beside it and numbered analog sites; on the left, the mission text",
      nota: "Cover: screenshot of the published site",
      caso: {
        problema: "Analog maps ask which place looks like the Moon. We asked where you can rehearse a specific mission.",
        hice: "In a team of five: a site with a 3D globe, four missions drawn from real campaigns, every site scored condition by condition, and a mode for planning a base on real terrain.",
        reto: "Making every number show where it comes from, and separating what's validated by real campaigns from what's only calculated.",
        resultado: "Delivered on time and published, with 19 new regions proposed for research. We didn't win, but we kept the project.",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027 (Talent Arena)",
      resumen: "Tells, frame by frame, which team has the ball from a football match's tracking data.",
      stack: ["Python", "NumPy", "pandas", "Markov models"],
      alt: "Kronos cover: football pitch in perspective with red and blue players and the ball",
      nota: "Cover: pitch illustration based on an open-data match (SkillCorner), not the challenge one",
      caso: {
        problema: "A full match, 199,319 frames, and the ball goes undetected 41% of the time.",
        hice: "A three-state hidden Markov model (home, away, dead ball) decoded with Viterbi, using three cues: proximity to the ball, team shape and set-piece signals.",
        reto: "Tuning the 12 parameters using other matches only, without a single label from the challenge match.",
        resultado: "On 10 held-out matches, the challenge metric (spellF1) goes from 0.408 to 0.528. Submission on 17 November.",
      },
    },
    granja: {
      nombre: "Educational coding platform",
      resumen: "A game for learning Java and C by programming a farming drone. The code is actually compiled.",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "Platform entry screen: island map with 10 worlds and a sign-up form",
      nota: "Cover: screenshot of the public entry screen",
      caso: {
        problema: "Practising Java and C with nothing to install and grading similar to 42's.",
        hice: "In-browser editor, 40 levels across 10 worlds, accounts, cloud saves and a weekly league.",
        reto: "Running other people's code safely on a shared free tier: unprivileged user, a queue and per-person execution limits.",
        resultado: "Deployed, with 30 automated tests passing. Still to be tried with a real class.",
      },
    },
    "crm-leads": {
      nombre: "Lead generation CRM",
      resumen: "A tool to find local businesses without a website, score them and move them through a sales pipeline.",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "Diagram: business search, lead scoring, sales pipeline, calendar and invoices",
      nota: "How-it-works diagram (no real data)",
      caso: {
        problema: "Finding local businesses without a website and following up with them was manual, scattered work.",
        hice: "Search over OpenStreetMap open data, lead scoring, sales pipeline, calendar and invoices.",
        reto: "Building it with no framework or npm (HTML and JavaScript with serverless functions), storing data in Redis in production or in files locally.",
        resultado: "Works locally; no real clients yet. Next step: verify production and harden the API.",
      },
    },
    "taller-crm": {
      nombre: "CRM for repair shops",
      resumen: "Customers, repairs, payments, QR receipts and public tracking for the customer. Multi-shop.",
      stack: ["Next.js", "React", "Supabase"],
      alt: "Diagram: customers and repairs, payments, QR receipt and public tracking",
      nota: "How-it-works diagram (no real data)",
      caso: {
        problema: "A repair shop needs to keep track of customers, repairs and payments without spreadsheets.",
        hice: "Customer and repair records, quotes, payments and outstanding balances, a printable QR receipt and a public tracking page.",
      },
    },
    trading: {
      nombre: "Algorithmic trading bot (demo account)",
      resumen: "A language model proposes trades and a risk layer written in code validates them. Paper money only.",
      stack: ["Python", "OKX API", "Claude API", "Tests"],
      alt: "Diagram: market data, LLM proposal, risk layer in code and order on a demo account",
      nota: "How-it-works diagram (no trades or balances)",
      caso: {
        problema: "Using a language model for investment decisions without letting it take on too much risk.",
        hice: "The LLM proposes and risk rules in code validate every order. The program refuses any account that isn't a demo.",
        reto: "Keeping the local portfolio always in sync with the exchange: automatic reconciliation and status alerts.",
        resultado: "170 automated tests. Demo results are a small sample and not conclusive.",
      },
    },
    videos: {
      nombre: "Automated AI video pipeline",
      resumen: "A prototype that generates 60–75 s vertical videos with an original 3D character: script, voice, scenes and render.",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "Three frames from a 3D animated video with an orange-capped character on a train",
      nota: "Cover: frames from a video generated by the pipeline itself",
      caso: {
        problema: "Producing short vertical videos without paying for tools.",
        hice: "A pipeline for script, voice, 3D scenes with an original character and automatic rendering.",
        reto: "Keeping voice, subtitles and animation in sync.",
        resultado: "First complete 70 s video generated end to end; unpublished, with details still to polish.",
      },
    },
  },
  tambien: [
    "Personal web planner (private): calendar, habits and memories with Next.js, Prisma and Supabase; 105 tests.",
    "Local AI with Ollama: 3B and 7B Qwen models on my own machine, with a character defined via a Modelfile.",
    "Earth right now: a map of NASA events (EONET API), hackathon practice.",
  ],
};

export default en;
