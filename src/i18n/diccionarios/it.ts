import type { Diccionario } from "../tipos";

/** Traduzione italiana di es.ts. */
const it: Diccionario = {
  meta: {
    titulo: "Zexu Guo — Portfolio",
    descripcion:
      "Zexu Guo, sviluppatore junior a Barcellona (DAM e 42). Applicazioni web, database e strumenti per piccole imprese. Cerco uno stage o un primo impiego junior da remoto.",
    descripcionCorta: "Sviluppatore junior: applicazioni web, database e strumenti per piccole imprese.",
    sitio: "Portfolio di Zexu Guo",
    ogAlt: "Portfolio di Zexu Guo, sviluppatore junior",
    puesto: "Sviluppatore junior",
  },
  ui: {
    saltar: "Vai al contenuto",
    navPrincipal: "Principale",
    nav: { trabajo: "Progetti", sobreMi: "Chi sono", contacto: "Contatti" },
    idioma: "Lingua",
    disponible: "Disponibile",
    verTrabajo: "Vedi i progetti",
    heroFrase: "Sviluppatore junior. Creo *applicazioni web* dal database allo schermo.",
    queHago: "(01) — Cosa faccio",
    trabajoTitulo: "Progetti *selezionati*",
    verEnVivo: "Vedi il progetto online",
    abrir: "Apri ↗",
    abrirEn: "Apri {titulo} in una nuova scheda",
    casoEstudio: "Caso di studio",
    caso: { problema: "Problema", hice: "Cosa ho fatto", reto: "Sfida tecnica", resultado: "Risultato" },
    tambien: "Inoltre",
    herramientasTitulo: "Con cosa *lavoro*",
    formacion: "Formazione",
    sobreTitulo: "Chi c'è *dietro*",
    sobreFrase: "Dall'hardware e dalle reti *al software.*",
    fuera: "Lontano dallo schermo",
    ahoraMismo: "In questo momento",
    actualizado: "Aggiornato a {fecha}",
    hackathonsFrase: "Imparo meglio *con una scadenza* e una squadra: per questo partecipo agli hackathon.",
    arrastra: "Trascina",
    siguienteFoto: "Foto successiva",
    contactoBusco: "Cerco uno stage o un primo impiego junior da remoto",
    hablamos: "*Parliamone*?",
    escribir: "Scrivimi",
    copiarEmail: "Copia email",
    copiado: "Copiato ✓",
    guardarContacto: "Salva contatto",
    volverArriba: "Torna su ↑",
    noEncontrado: {
      codigo: "Errore 404",
      titulo: "Questa pagina non esiste",
      texto: "Forse il link è scritto male o la pagina è stata spostata. Tutto il portfolio è nella home.",
      volver: "Torna alla home",
    },
  },
  presentacion: { rol: "Sviluppatore junior · Barcellona" },
  manifiesto:
    "Realizzo applicazioni web e strumenti *per piccole imprese,* dal database allo schermo. Studio a *42 Barcelona* e nel DAM, e quasi tutto quello che so l'ho imparato *costruendo cose che vengono usate davvero.*",
  cifras: ["progetti con caso di studio", "hackathon nel 2026–2027", "test automatici nei miei progetti", "funzioni C in Libft (42)"],
  tecnico: {
    intro:
      "Ho iniziato dall'hardware e dalle reti e a poco a poco sono passato al software, quindi mi trovo a mio agio tanto con un database quanto con un server Linux. Quasi tutto quello che so l'ho imparato realizzando progetti reali.",
    stack: [
      { grupo: "Linguaggi", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML e CSS"] },
      { grupo: "Web", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "Dati e cloud", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy e pandas", "Vercel"] },
      { grupo: "Sistemi e strumenti", items: ["Linux", "Shell", "Git e GitHub", "API REST", "Ollama (IA locale)"] },
    ],
    formacion: [
      {
        titulo: "DAM · Sviluppo di applicazioni multipiattaforma",
        lugar: "ITIC Barcelona · 1° anno, in corso",
        texto: "Programmazione, database, sistemi informatici, linguaggi di markup, gestionali aziendali (ERP/CRM) e inglese professionale.",
      },
      {
        titulo: "42 Barcelona",
        lugar: "Scuola di programmazione · in corso",
        texto: "Niente docenti né orari: si impara facendo progetti e valutandosi a vicenda tra studenti. Piscine di Shell e C completata e Libft fatta (43 funzioni della libreria standard del C).",
      },
      {
        titulo: "SMX · Sistemi microinformatici e reti",
        lugar: "Escola del Treball · diploma tecnico",
        texto: "Assemblaggio e manutenzione di computer, reti, sistemi operativi e sicurezza informatica.",
      },
    ],
    hackathons:
      "Hackathon: NASA Space Apps Challenge 2026 con il team Logos (Terra Vista) e More Than A Hack 2027 di Talent Arena con il team Kronos.",
  },
  sobreMi: {
    texto:
      "Sono Zexu, di Barcellona. Sono entrato nell'informatica dall'hardware e dalle reti e a poco a poco sono arrivato al software. Ho lavorato come tecnico di supporto e di sistemi, a Barcellona e in Portogallo (Erasmus). Mi piace imparare costruendo cose che si possano usare.",
    intereses: [
      { titulo: "Arrampicata", texto: "In palestra e boulder." },
      { titulo: "Giochi gestionali e di costruzione", texto: "Factorio, Cities: Skylines, Kerbal Space Program." },
      { titulo: "Manga, anime e cinema", texto: "E tanta musica." },
      { titulo: "Sport", texto: "Mi alleno per il triathlon: palestra, corsa e ciclismo." },
    ],
    ahora: [
      "Sto finendo Libft e preparando la sua valutazione a 42.",
      "Frequento il 1° anno di DAM: programmazione, database e sistemi.",
      "Sto rifinendo questo portfolio e i miei progetti (piattaforma educativa e video automatici).",
      "Ho appena fatto il mio primo hackathon: NASA Space Apps Challenge 2026, con il team Logos.",
      "Sto consegnando Kronos, la sfida di More Than A Hack 2027 (Talent Arena).",
    ],
    fecha: "novembre 2026",
  },
  fotos: {
    perfil: { alt: "Ritratto di Zexu Guo sorridente, su sfondo chiaro", pie: "Zexu Guo, Barcellona" },
    eventoRetrato: { alt: "Zexu Guo a braccia conserte a un evento tecnologico", pie: "A un evento tecnologico, Barcellona" },
    evento: { alt: "Zexu Guo a braccia conserte a un evento tecnologico", pie: "A un evento tecnologico, Barcellona" },
    pitch: {
      alt: "Zexu Guo presenta al microfono, accanto al suo team, davanti al pubblico di un hackathon",
      pie: "Presentazione con il team Logos · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "Hackathon della NASA con il team Logos: dove provare sulla Terra una missione concreta sulla Luna o su Marte.",
      stack: ["Next.js", "TypeScript", "Three.js", "Dati NASA"],
      alt: "La Terra con la Luna accanto e luoghi analoghi numerati; a sinistra, il testo della missione",
      nota: "Copertina con lo screenshot del sito pubblicato",
      caso: {
        problema: "Le mappe di siti analoghi chiedono quale luogo somigli alla Luna. Noi ci chiediamo dove si possa provare una missione concreta.",
        hice: "In un team di cinque: sito con globo 3D, quattro missioni tratte da campagne reali, ogni luogo valutato condizione per condizione e una modalità per pianificare una base su terreno reale.",
        reto: "Fare in modo che ogni numero dica da dove viene e separare ciò che è validato da campagne reali da ciò che è solo calcolato.",
        resultado: "Consegnato in tempo e pubblicato, con 19 nuove regioni proposte per la ricerca. Non abbiamo vinto, ma il progetto resta.",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027 (Talent Arena)",
      resumen: "Indica, fotogramma per fotogramma, quale squadra ha il pallone a partire dal tracking di una partita di calcio.",
      stack: ["Python", "NumPy", "pandas", "Modelli di Markov"],
      alt: "Copertina di Kronos: campo da calcio in prospettiva con giocatori rossi e blu e il pallone",
      nota: "Copertina: illustrazione del campo basata su una partita di dati aperti (SkillCorner), non della sfida",
      caso: {
        problema: "Una partita intera, 199.319 fotogrammi, e il pallone non viene rilevato il 41% del tempo.",
        hice: "Un modello di Markov nascosto a tre stati (casa, ospiti, palla inattiva) decodificato con Viterbi, con tre indizi: vicinanza al pallone, disposizione delle squadre e segnali di palla inattiva.",
        reto: "Calibrare i 12 parametri solo con altre partite, senza usare nessuna etichetta della partita della sfida.",
        resultado: "Su 10 partite tenute da parte, la metrica della sfida (spellF1) passa da 0,408 a 0,528. Consegna il 17 novembre.",
      },
    },
    granja: {
      nombre: "Piattaforma educativa di programmazione",
      resumen: "Un gioco per imparare Java e C programmando un drone contadino. Il codice viene compilato davvero.",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "Schermata d'ingresso della piattaforma: mappa di isole con 10 mondi e modulo per creare un account",
      nota: "Copertina con lo screenshot della schermata d'ingresso pubblica",
      caso: {
        problema: "Esercitarsi in Java e C senza installare nulla e con una correzione simile a quella di 42.",
        hice: "Editor nel browser, 40 livelli in 10 mondi, account, salvataggi nel cloud e lega settimanale.",
        reto: "Eseguire codice altrui in sicurezza e con una quota gratuita condivisa: utente senza privilegi, coda e limiti di esecuzioni per persona.",
        resultado: "Online, con 30 test automatici superati. Manca ancora una prova con una classe reale.",
      },
    },
    "crm-leads": {
      nombre: "CRM per l'acquisizione di lead",
      resumen: "Strumento per trovare attività locali senza sito web, assegnare loro un punteggio e seguirle lungo un funnel di vendita.",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "Schema: ricerca di attività, punteggio del lead, funnel di vendita, agenda e fatture",
      nota: "Schema di funzionamento (senza dati reali)",
      caso: {
        problema: "Cercare attività locali senza sito web e seguirle era un lavoro manuale e dispersivo.",
        hice: "Motore di ricerca sui dati aperti di OpenStreetMap, punteggio dei lead, funnel di vendita, agenda e fatture.",
        reto: "Farlo senza framework né npm (HTML e JavaScript con funzioni serverless) e salvare i dati su Redis in produzione o su file in locale.",
        resultado: "Funziona in locale; ancora senza clienti reali. Prossimo passo: verificare la produzione e rendere più robusta l'API.",
      },
    },
    "taller-crm": {
      nombre: "CRM per officine di riparazione",
      resumen: "Clienti, riparazioni, pagamenti, ricevuta con QR e tracciamento pubblico per il cliente. Multi-officina.",
      stack: ["Next.js", "React", "Supabase"],
      alt: "Schema: clienti e riparazioni, pagamenti, ricevuta con QR e tracciamento pubblico",
      nota: "Schema di funzionamento (senza dati reali)",
      caso: {
        problema: "Un'officina deve tenere sotto controllo clienti, riparazioni e incassi senza fogli di calcolo.",
        hice: "Schede cliente e riparazione, preventivo, pagamenti e insoluti, ricevuta stampabile con QR e una pagina pubblica di tracciamento.",
      },
    },
    trading: {
      nombre: "Bot di trading algoritmico (conto demo)",
      resumen: "Un modello linguistico propone le operazioni e uno strato di rischio scritto in codice le convalida. Solo denaro fittizio.",
      stack: ["Python", "OKX API", "Claude API", "Test"],
      alt: "Schema: dati di mercato, proposta dell'LLM, strato di rischio nel codice e ordine sul conto demo",
      nota: "Schema di funzionamento (senza operazioni né saldi)",
      caso: {
        problema: "Usare un modello linguistico nelle decisioni di investimento senza che possa rischiare troppo.",
        hice: "L'LLM propone e le regole di rischio nel codice convalidano ogni ordine. Il programma rifiuta qualsiasi conto che non sia demo.",
        reto: "Fare in modo che il portafoglio locale coincida sempre con quello dell'exchange: riconciliazione automatica e avvisi di stato.",
        resultado: "170 test automatici. I risultati sul conto demo si basano su un campione ridotto e non sono conclusivi.",
      },
    },
    videos: {
      nombre: "Pipeline video automatizzata con IA",
      resumen: "Prototipo che genera video verticali da 60–75 s con un personaggio 3D originale: copione, voce, scene e render.",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "Tre fotogrammi di un video d'animazione 3D con un personaggio dal berretto arancione su un treno",
      nota: "Copertina con fotogrammi di un video generato dalla pipeline stessa",
      caso: {
        problema: "Produrre brevi video verticali senza spendere in strumenti a pagamento.",
        hice: "Un flusso di copione, voce, scene 3D con un personaggio originale e render automatico.",
        reto: "Mantenere sincronizzati voce, sottotitoli e animazione.",
        resultado: "Primo video completo di 70 s generato dall'inizio alla fine; non ancora pubblicato e con dettagli da rifinire.",
      },
    },
  },
  tambien: [
    "Agenda web personale (privata): calendario, abitudini e ricordi con Next.js, Prisma e Supabase; 105 test.",
    "IA locale con Ollama: modelli Qwen da 3B e 7B sul mio computer, con un personaggio definito tramite Modelfile.",
    "La Terra in questo momento: mappa con gli eventi della NASA (API EONET), esercizio per gli hackathon.",
  ],
};

export default it;
