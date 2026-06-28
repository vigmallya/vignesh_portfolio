import type { Translations } from '@/types'

const TECH_ITEMS = [
  { name: 'Python',       file: '/tech/python.png' },
  { name: 'PyTorch',      file: '/tech/pytorch.png' },
  { name: 'TensorFlow',   file: '/tech/tensorflow.png' },
  { name: 'React',        file: '/tech/react.png' },
  { name: 'Node.js',      file: '/tech/node.png' },
  { name: 'FastAPI',      file: '/tech/fastapi.png' },
  { name: 'TypeScript',   file: '/tech/typescript.png' },
  { name: 'JavaScript',   file: '/tech/javascript.png' },
  { name: 'LangChain',    file: '/tech/langchain.png' },
  { name: 'Hugging Face', file: '/tech/huggingface.png' },
  { name: 'Docker',       file: '/tech/docker.png' },
  { name: 'Kubernetes',   file: '/tech/kubernetes.png' },
  { name: 'AWS',          file: '/tech/aws.png' },
  { name: 'PostgreSQL',   file: '/tech/postgres.png' },
  { name: 'Git',          file: '/tech/git.png' },
]

const PROJECTS_DE = [
  {
    icon: 'ticket',
    name: 'Ticket Triage Agent',
    github: 'https://github.com/vigmallya/ticket-triage-agent',
    desc: 'Autonomes LLM-Agentensystem mit LangGraph und FastAPI für End-to-End-Ticket-Triage mit dynamischem Routing, Klassifizierung, Antwortgenerierung und LangSmith-Observability.',
    highlights: ['60% weniger Triage-Zeit', 'Auto-Klassifizierung'],
    tags: ['LangGraph', 'FastAPI', 'LLM', 'LangSmith', 'Agentic AI'],
  },
  {
    icon: 'film',
    name: 'Movie Genres Classification',
    github: 'https://github.com/vigmallya/movie-genres-classification',
    desc: 'Erstautoren-Forschungspaper mit Multi-Class-Klassifikatoren (Bi-LSTMs und CNNs) auf dem IMDB-Datensatz (50K Beispiele). Evaluierung von ResNet50, VGG16 und DenseNet169.',
    highlights: ['91% Genauigkeit (DenseNet169)', 'Paper veröffentlicht'],
    tags: ['Deep Learning', 'CNNs', 'Bi-LSTM', 'DenseNet169', 'Computer Vision'],
  },
  {
    icon: 'trend',
    name: 'Churn Prediction',
    github: 'https://github.com/vigmallya/churn-prediction',
    desc: 'Unüberwachtes Lernmodell für 4 Mio. unbeschriftete Finanzdatensätze. EDA und Feature-Engineering für 15+ domänenspezifische Features. XGBoost, GBM und Random Forest.',
    highlights: ['15% bessere Erkennung', 'LogLoss: 0.28'],
    tags: ['XGBoost', 'GBM', 'Random Forest', 'Feature Engineering'],
  },
]

const PROJECTS_EN = [
  {
    icon: 'ticket',
    name: 'Ticket Triage Agent',
    github: 'https://github.com/vigmallya/ticket-triage-agent',
    desc: 'Autonomous LLM agent system using LangGraph and FastAPI for end-to-end ticket triage with dynamic routing, issue classification, response generation, and LangSmith-powered observability.',
    highlights: ['60% reduction in triage time', 'Auto-classification'],
    tags: ['LangGraph', 'FastAPI', 'LLM', 'LangSmith', 'Agentic AI'],
  },
  {
    icon: 'film',
    name: 'Movie Genres Classification',
    github: 'https://github.com/vigmallya/movie-genres-classification',
    desc: 'First-authored research paper implementing multi-class classifiers using Bi-directional LSTMs and CNNs on the IMDB Movie Dataset (50K samples). Evaluated ResNet50, VGG16, and DenseNet169.',
    highlights: ['91% accuracy with DenseNet169', 'Research paper published'],
    tags: ['Deep Learning', 'CNNs', 'Bi-LSTM', 'DenseNet169', 'Computer Vision'],
  },
  {
    icon: 'trend',
    name: 'Churn Prediction',
    github: 'https://github.com/vigmallya/churn-prediction',
    desc: 'Unsupervised learning model for 4M records of unlabeled financial data. EDA and feature engineering to create 15+ domain-specific features. Trained XGBoost, GBM, and Random Forest models.',
    highlights: ['15% detection improvement', 'LogLoss: 0.28'],
    tags: ['XGBoost', 'GBM', 'Random Forest', 'Feature Engineering'],
  },
]

// ─── GERMAN ───────────────────────────────────────────────────────────────────
export const de: Translations = {
  nav: {
    start: 'Start', about: 'Über', skills: 'Skills', techstack: 'Stack',
    projects: 'Projekte', experience: 'Werdegang', blog: 'Blog', contact: 'Kontakt',
  },
  hero: {
    eyebrow: 'AI / ML ENGINEER · HAMBURG, DEUTSCHLAND',
    greeting: 'Hallo, ich bin',
    buildPrefix: 'Ich bin',
    typed: ['AI/ML Engineer', 'Fullstack-Entwickler', 'immer im Training'],
    lead: 'Ich entwickle intelligente Systeme und datengetriebene Produkte — und überbrücke die Lücke zwischen unordentlichen Rohdaten und produktionsreifer KI.',
    ctaPrimary: 'Projekte ansehen',
    ctaGhost: 'Kontakt',
    photo: 'Vignesh Mallya',
    available: 'Offen für neue Möglichkeiten',
  },
  marquee: ['MACHINE LEARNING', 'FULLSTACK', 'PYTHON', 'REACT', 'LLM SYSTEMS', 'FASTAPI', 'LANGCHAIN', 'VECTORDB', 'KNOWLEDGE GRAPHS'],
  about: {
    tag: '01 — Über mich',
    title: 'Ich verbinde maschinelles Lernen mit sauberem Produkt-Engineering.',
    p1: 'Ich bin Vignesh Mallya, AI/ML Engineer und Data Scientist — derzeit im Master Management & Data Science an der Leuphana Universität Lüneburg. Meine Leidenschaft gilt der Verwandlung unordentlicher Industriedaten in saubere Pipelines und intelligente Systeme.',
    p2: 'Außerhalb der Arbeit lese ich über KI-Systeme, koche gerne und erkunde Deutschland — immer auf der Suche, ein etwas besserer Mensch zu werden.',
    cards: [
      { icon: 'edu',      title: 'Leuphana Universität Lüneburg', meta: 'MSc Management & Data Science',                         period: 'Okt 2023 – heute'  },
      { icon: 'edu',      title: 'Masterarbeit',                   meta: 'NL→SPARQL-Generierung mit LLMs auf Wikidata · 17,8M Triples, 4 Modelle, 12 Prompting-Strategien', period: 'Fast abgeschlossen' },
      { icon: 'work',     title: 'Working Student @ Safran',       meta: 'Data Analyst · Python, Power BI, Industriedaten',      period: 'Okt 2024 – heute'  },
      { icon: 'location', title: 'Hamburg, Deutschland',            meta: 'Offen für Möglichkeiten in DE & international'                                      },
    ],
  },
  skills: {
    tag: '02 — Fähigkeiten',
    title: 'Werkzeuge & Technologien',
    groups: [
  {
    name: 'AI / ML & LLMs',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'LangChain', 'LangGraph', 'RAG', 'LoRA', 'vLLM', 'SPARQL']
  },
  {
    name: 'Sprachen & Frameworks',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'R', 'React', 'Node.js', 'FastAPI', 'Next.js', 'Flask']
  },
  {
    name: 'Daten & Datenbanken',
    items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'GraphDB', 'ChromaDB', 'FAISS', 'Power BI', 'Pandas', 'openpyxl', 'Wikidata']
  },
  {
    name: 'Cloud, DevOps & MLOps',
    items: ['AWS', 'Docker', 'Kubernetes', 'MLflow', 'Jenkins', 'GitHub Actions', 'Airflow']
  },],
  },
  techstack: {
    tag: '03 — Tech-Stack',
    title: 'Mein Tech-Stack',
    subtitle: 'Wirf die Logos herum — Physik inklusive. Ziehen zum Spielen.',
    hint: 'Ziehen zum Spielen', 
    items: TECH_ITEMS,
  },
  projects: {
    tag: '04 — Projekte',
    title: 'Ausgewählte Arbeiten',
    subtitle: 'Ein paar Dinge, die ich gebaut habe.',
    viewAll: 'Mehr auf GitHub',
    items: PROJECTS_DE,
  },
  experience: {
    tag: '05 — Werdegang',
    title: 'Beruflicher Weg',
    items: [
      {
        role: 'Masterarbeit — Forschung',
        org: 'Leuphana Universität Lüneburg',
        period: '2025 – heute · Deutschland',
        desc: 'Evaluation, ob LLMs natürlichsprachliche Fragen in SPARQL-Anfragen auf Wikidata umwandeln können — und ob das neuere SPARQL 1.2 (RDF-star), standardisiert 2023, für Modelle leichter zu generieren ist als das ausführliche SPARQL 1.1. Aufbau eines eigenen Wikidata-Wissensgraphen mit 17,8 Mio. Triples, 12 Prompting-Strategien (Zero/One/Few-Shot, mit und ohne Entity-Hints), Evaluation von 4 Open-Source-LLMs (Qwen2.5-7B, Llama-3.1-8B, Mistral-7B, Gemma-2-9B) auf 500 Fragen. Kernergebnis: SPARQL 1.2 erreicht unter Few-Shot-Prompting nahezu identische Genauigkeit wie SPARQL 1.1 — bestes Modell: 57% Exact Match. Aktuell: LoRA-Fine-Tuning von Qwen3.5-2B auf NL→SPARQL-1.2-Paaren.',
      },
      {
        role: 'Working Student — Data Analyst',
        org: 'Safran Helicopter Engines',
        period: 'Okt 2024 – heute · Deutschland',
        desc: 'Python-Automatisierungspipelines (Pandas, openpyxl) ersetzten manuelle Excel-Workflows. Power BI-Dashboards für Produktions- und Qualitäts-KPIs. Arbeit mit strukturierten Industriedaten (Finanz- und Einkaufsdaten, Wartungsprotokolle) — direkt anwendbar für RAG- und LLM-Systeme.',
      },
      {
        role: 'Technology Analyst',
        org: 'Infosys Ltd',
        period: 'Jan 2021 – Aug 2023 · Indien',
        desc: 'MERN-Stack-Microservices auf AWS (EC2, S3, DynamoDB) aufgebaut — API-Latenz um 35% reduziert. 6-köpfiges Agile-Team geleitet, CI/CD-Pipelines (Jenkins, GitHub Actions) eingeführt und Release-Zyklen um 40% verkürzt. 50K+ tägliche Transaktionen mit 99,8% Uptime-SLA.',
      },
      {
        role: 'Systems Engineer',
        org: 'Infosys Ltd',
        period: 'Dez 2019 – Jan 2021 · Indien',
        desc: 'Full-Stack-Features (Node.js, React, MongoDB) für Enterprise-Kunden in Logistik und E-Commerce entwickelt. Automatisierte Datenaufnahme-Pipelines reduzierten Reporting-Aufwand um 60%. Mitarbeit an einem Produkt mit 200K Nutzern über 3 Zeitzonen.',
      },
      {
        role: 'Systems Engineer Trainee',
        org: 'Infosys Ltd',
        period: 'Jul 2019 – Dez 2019 · Indien',
        desc: 'Intensivtraining in Software-Engineering, Datenstrukturen und Enterprise Java/Python. Abschlussprojekt: vollständige CRUD-Anwendung — Top 10% des Ausbildungsjahrgangs.',
      },
    ],
  },
  blog: {
    tag: '06 — Blog',
    title: 'Gedanken & Notizen',
    subtitle: 'Schreiben über ML, Engineering und das Menschsein.',
    readMore: 'Lesen',
    readTime: 'Min. Lesezeit',
    items: [
      { title: 'RAG-Systeme, die wirklich funktionieren', date: 'Mai 2026',    min: 8, excerpt: 'Was ich beim Bauen produktionsreifer Retrieval-Pipelines gelernt habe.'         },
      { title: 'Von der Forschung zur Produktion',        date: 'März 2026',   min: 6, excerpt: 'Die Lücke zwischen Notebook und Live-System — und wie man sie schließt.'         },
      { title: 'Bleib menschlich beim Bauen',             date: 'Januar 2026', min: 4, excerpt: 'Eine Notiz darüber, warum Empathie das beste Engineering-Werkzeug ist.'          },
    ],
    soon: {
      eyebrow: 'Demnächst verfügbar',
      heading: 'Hier schreibe ich auf, was ich lerne',
      body: 'Ich baue diesen Bereich auf, um Einblicke zu teilen — technische Tiefgänge, schnelle Tipps aus Nebenprojekten und Notizen aus allem, was ich lese. Kein Füllmaterial, nur das, was ich gerne früher gefunden hätte.',
      chips: [
        { icon: '⚙️', label: 'Technische Tiefgänge'           },
        { icon: '🔍', label: 'Dinge, die ich herausgefunden habe' },
        { icon: '📖', label: 'Notizen & Erkenntnisse'          },
      ],
      notifyPrefix:    'In der Zwischenzeit findest du mich auf',
      notifyLinkLabel: 'LinkedIn',
      notifyUrl:       'https://www.linkedin.com/in/v-mallya/',
      notifySuffix:    '.',
    },
  },
  contact: {
    tag: '07 — Kontakt',
    title: 'Lass uns etwas\nbauen.',
    subtitle: 'Offen für Festanstellung, Werkstudentenstellen und gute Gespräche.',
    emailLabel: 'E-Mail',
    email: 'vignesh.mallya315@gmail.com',
    socialLabel: 'Sozial',
    cta: 'Nachricht senden',
    socials: [
      { label: 'GitHub',    handle: '@vigmallya',        icon: 'github',    url: 'https://github.com/vigmallya'                  },
      { label: 'LinkedIn',  handle: 'in/v-mallya',       icon: 'linkedin',  url: 'https://www.linkedin.com/in/v-mallya/'         },
      { label: 'Instagram', handle: '@_vignesh.mallya_', icon: 'instagram', url: 'https://www.instagram.com/_vignesh.mallya_'    },
    ],
  },
  footer: { tagline: 'Gebaut mit Code, Kaffee und Neugier.', rights: 'Alle Rechte vorbehalten.' },
  a11y: { theme: 'Design wechseln', lang: 'Sprache wechseln' },
}

// ─── ENGLISH ──────────────────────────────────────────────────────────────────
export const en: Translations = {
  nav: {
    start: 'Start', about: 'About', skills: 'Skills', techstack: 'Stack',
    projects: 'Projects', experience: 'Experience', blog: 'Blog', contact: 'Contact',
  },
  hero: {
    eyebrow: 'AI / ML ENGINEER · HAMBURG, GERMANY',
    greeting: "Hi, I'm",
    buildPrefix: "I'm",
    typed: ['an AI/ML Engineer', 'a Fullstack Developer', 'always in training'],
    lead: 'I build intelligent systems and data-driven products, bridging the gap between messy real-world data and production-ready AI.',
    ctaPrimary: 'View projects',
    ctaGhost: 'Contact',
    photo: 'Vignesh Mallya',
    available: 'Open to new opportunities',
  },
  marquee: ['MACHINE LEARNING', 'FULLSTACK', 'PYTHON', 'REACT', 'LLM SYSTEMS', 'FASTAPI', 'LANGCHAIN', 'VECTORDB', 'KNOWLEDGE GRAPHS'],
  about: {
    tag: '01 — About',
    title: 'I bridge machine learning with clean product engineering.',
    p1: "I'm Vignesh Mallya, an AI/ML engineer and data scientist currently pursuing my Master's in Management & Data Science at Leuphana University Lüneburg. I'm passionate about turning messy industrial data into clean pipelines and production-ready intelligent systems.",
    p2: "Outside work, I read about AI systems, cook, explore Germany, and try to be a slightly better human being each day.",
    cards: [
      { icon: 'edu',      title: 'Leuphana University Lüneburg', meta: 'MSc Management & Data Science',                                                              period: 'Oct 2023 – Present'    },
      { icon: 'edu',      title: 'Master Thesis',                 meta: 'NL→SPARQL generation with LLMs on Wikidata · 17.8M triples, 4 models, 12 prompting strategies', period: 'Nearly complete'       },
      { icon: 'work',     title: 'Working Student @ Safran',      meta: 'Data Analyst · Python, Power BI, Industrial Data',                                          period: 'Oct 2024 – Present'    },
      { icon: 'location', title: 'Based in Hamburg, Germany',      meta: 'Open to opportunities in DE & internationally'                                                                              },
    ],
  },
  skills: {
    tag: '02 — Skills',
    title: 'Tools & technologies',
    groups: [
  {
    name: 'AI / ML & LLMs',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'LangChain', 'LangGraph', 'RAG', 'LoRA', 'vLLM', 'SPARQL']  },
  {
    name: 'Languages & Frameworks',
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'R', 'React', 'Node.js', 'FastAPI', 'Next.js', 'Flask']
  },
  {
    name: 'Data & Databases',
    items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'GraphDB', 'ChromaDB', 'FAISS', 'Power BI', 'Pandas', 'openpyxl', 'Wikidata']
  },
  {
    name: 'Cloud, DevOps & MLOps',
    items: ['AWS', 'Docker', 'Kubernetes', 'MLflow', 'Jenkins', 'GitHub Actions', 'Airflow']
  },
],
  },
  techstack: {
    tag: '03 — Tech Stack',
    title: 'My Tech Stack',
    subtitle: 'Toss the logos around — physics included. Drag to play.',
    hint: 'drag to interact',   // ← add
    items: TECH_ITEMS,
  },
  projects: {
    tag: '04 — Projects',
    title: 'Selected work',
    subtitle: "A few things I've built.",
    viewAll: 'View More on GitHub',
    items: PROJECTS_EN,
  },
  experience: {
    tag: '05 — Experience',
    title: 'Career path',
    items: [
      {
        role: 'Master Thesis Researcher',
        org: 'Leuphana University Lüneburg',
        period: '2025 – Present · Germany',
        desc: 'Evaluating whether LLMs can generate SPARQL queries from plain English questions on Wikidata — and whether the newer SPARQL 1.2 (RDF-star) format, standardised in 2023, is easier for models to produce than verbose SPARQL 1.1. Built a custom Wikidata knowledge graph of 17.8M triples, designed 12 prompting strategies (zero/one/few-shot, with and without entity hints), and benchmarked 4 open-source LLMs (Qwen2.5-7B, Llama-3.1-8B, Mistral-7B, Gemma-2-9B) across 500 questions. Key finding: SPARQL 1.2 reaches near-identical accuracy to SPARQL 1.1 under few-shot prompting — best model achieves 57% exact match. Performance is driven by entity grounding and syntax demonstration, not query format. Currently extending with LoRA fine-tuning of Qwen3.5-2B on NL→SPARQL 1.2 pairs.',
      },
      {
        role: 'Working Student — Data Analyst',
        org: 'Safran Helicopter Engines',
        period: 'Oct 2024 – Present · Germany',
        desc: 'Built Python automation pipelines (Pandas, openpyxl) replacing manual Excel workflows. Created Power BI dashboards surfacing production and quality KPIs. Worked with structured industrial data (finance and purchase data, maintenance logs) — directly applicable to RAG and LLM system contexts.',
      },
      {
        role: 'Technology Analyst',
        org: 'Infosys Ltd',
        period: 'Jan 2021 – Aug 2023 · India',
        desc: 'Architected and deployed MERN stack microservices on AWS (EC2, S3, DynamoDB), reducing API response latency by 35%. Led a 6-member agile team, introduced CI/CD pipelines (Jenkins, GitHub Actions) cutting release cycles by 40%. Handled 50K+ daily transactions with 99.8% uptime SLA.',
      },
      {
        role: 'Systems Engineer',
        org: 'Infosys Ltd',
        period: 'Dec 2019 – Jan 2021 · India',
        desc: 'Developed full-stack features (Node.js, React, MongoDB) for enterprise clients in logistics and e-commerce. Built automated data ingestion pipelines reducing manual reporting effort by 60%. Contributed to a 200K-user product across 3 time zones.',
      },
      {
        role: 'Systems Engineer Trainee',
        org: 'Infosys Ltd',
        period: 'Jul 2019 – Dec 2019 · India',
        desc: 'Completed intensive training in software engineering fundamentals, data structures, and enterprise Java/Python development. Delivered a fully functional CRUD application as capstone project — ranked in top 10% of training cohort.',
      },
    ],
  },
  blog: {
    tag: '06 — Blog',
    title: 'Thoughts & notes',
    subtitle: 'Writing about ML, engineering and being human.',
    readMore: 'Read',
    readTime: 'min read',
    items: [
      { title: 'RAG systems that actually work', date: 'May 2026', min: 8, excerpt: 'What I learned building production-grade retrieval pipelines.'              },
      { title: 'From research to production',    date: 'Mar 2026', min: 6, excerpt: 'The gap between notebook and live system — and how to close it.'            },
      { title: 'Stay human while you build',     date: 'Jan 2026', min: 4, excerpt: 'A note on why empathy is the best engineering tool.'                        },
    ],
    soon: {
      eyebrow: 'Coming soon',
      heading: 'Where I write about what I learn',
      body: "I'm building this space to share write-ups on things I find interesting — technical deep-dives, quick tips from side projects, and notes from things I've read. No fluff, just the stuff I wish I'd found earlier.",
      chips: [
        { icon: '⚙️', label: 'Dev deep-dives'       },
        { icon: '🔍', label: 'Things I figured out' },
        { icon: '📖', label: 'Notes & learnings'    },
      ],
      notifyPrefix:    'Check back soon — or find me on',
      notifyLinkLabel: 'LinkedIn',
      notifyUrl:       'https://www.linkedin.com/in/v-mallya/',
      notifySuffix:    'in the meantime.',
    },
  },
  contact: {
    tag: '07 — Contact',
    title: "Let's build\nsomething.",
    subtitle: 'Open to full-time roles and good conversations.',
    emailLabel: 'Email',
    email: 'vignesh.mallya315@gmail.com',
    socialLabel: 'Social',
    cta: 'Send a message',
    socials: [
      { label: 'GitHub',    handle: '@vigmallya',        icon: 'github',    url: 'https://github.com/vigmallya'               },
      { label: 'LinkedIn',  handle: 'in/v-mallya',       icon: 'linkedin',  url: 'https://www.linkedin.com/in/v-mallya/'      },
      { label: 'Instagram', handle: '@_vignesh.mallya_', icon: 'instagram', url: 'https://www.instagram.com/_vignesh.mallya_' },
    ],
  },
  footer: { tagline: 'Built with code, coffee and curiosity.', rights: 'All rights reserved.' },
  a11y: { theme: 'Switch theme', lang: 'Switch language' },
}

export const i18n = { de, en }