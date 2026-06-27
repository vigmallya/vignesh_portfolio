import type { Translations } from '@/types'

const TECH_ITEMS = [
  { name: 'Python',      file: '/tech/python.png' },
  { name: 'PyTorch',     file: '/tech/pytorch.png' },
  { name: 'TensorFlow',  file: '/tech/tensorflow.png' },
  { name: 'React',       file: '/tech/react.png' },
  { name: 'Node.js',     file: '/tech/node.png' },
  { name: 'FastAPI',     file: '/tech/fastapi.png' },
  { name: 'TypeScript',  file: '/tech/typescript.png' },
  { name: 'JavaScript',  file: '/tech/javascript.png' },
  { name: 'LangChain',   file: '/tech/langchain.png' },
  { name: 'Hugging Face',file: '/tech/huggingface.png' },
  { name: 'Docker',      file: '/tech/docker.png' },
  { name: 'Kubernetes',  file: '/tech/kubernetes.png' },
  { name: 'AWS',         file: '/tech/aws.png' },
  { name: 'PostgreSQL',  file: '/tech/postgres.png' },
  { name: 'Git',         file: '/tech/git.png' },
]

const PROJECTS_DE = [
  {
    icon: 'ticket',
    name: 'Ticket Triage Agent',
    github: 'https://github.com/vignesh/ticket-triage-agent',
    desc: 'Autonomes LLM-Agentensystem mit LangGraph und FastAPI für End-to-End-Ticket-Triage mit dynamischem Routing, Klassifizierung, Antwortgenerierung und LangSmith-Observability.',
    highlights: ['60% weniger Triage-Zeit', 'Auto-Klassifizierung'],
    tags: ['LangGraph', 'FastAPI', 'LLM', 'LangSmith', 'Agentic AI'],
  },
  {
    icon: 'film',
    name: 'Movie Genres Classification',
    github: 'https://github.com/vignesh/movie-genres-classification',
    desc: 'Erstautoren-Forschungspaper mit Multi-Class-Klassifikatoren (Bi-LSTMs und CNNs) auf dem IMDB-Datensatz (50K Beispiele). Evaluierung von ResNet50, VGG16 und DenseNet169.',
    highlights: ['91% Genauigkeit (DenseNet169)', 'Paper veröffentlicht'],
    tags: ['Deep Learning', 'CNNs', 'Bi-LSTM', 'DenseNet169', 'Computer Vision'],
  },
  {
    icon: 'trend',
    name: 'Churn Prediction',
    github: 'https://github.com/vignesh/churn-prediction',
    desc: 'Unüberwachtes Lernmodell für 4 Mio. unbeschriftete Finanzdatensätze. EDA und Feature-Engineering für 15+ domänenspezifische Features. XGBoost, GBM und Random Forest.',
    highlights: ['15% bessere Erkennung', 'LogLoss: 0.28'],
    tags: ['XGBoost', 'GBM', 'Random Forest', 'Feature Engineering'],
  },
  {
    icon: 'vignesh',
    name: 'vignesh Trend',
    github: 'https://github.com/vignesh/churn-prediction',
    desc: 'Unüberwachtes Lernmodell für 4 Mio. unbeschriftete Finanzdatensätze. EDA und Feature-Engineering für 15+ domänenspezifische Features. XGBoost, GBM und Random Forest.',
    highlights: ['15% bessere Erkennung', 'LogLoss: 0.28'],
    tags: ['Mallya', 'GBM', 'Random', 'Features'],
  },
]

const PROJECTS_EN = [
  {
    icon: 'ticket',
    name: 'Ticket Triage Agent',
    github: 'https://github.com/vignesh/ticket-triage-agent',
    desc: 'Autonomous LLM agent system using LangGraph and FastAPI for end-to-end ticket triage with dynamic routing, issue classification, response generation, and LangSmith-powered observability.',
    highlights: ['60% reduction in triage time', 'Auto-classification'],
    tags: ['LangGraph', 'FastAPI', 'LLM', 'LangSmith', 'Agentic AI'],
  },
  {
    icon: 'film',
    name: 'Movie Genres Classification',
    github: 'https://github.com/vignesh/movie-genres-classification',
    desc: 'First-authored research paper implementing multi-class classifiers using Bi-directional LSTMs and CNNs on IMDB Movie Dataset (50K samples). Evaluated ResNet50, VGG16, and DenseNet169.',
    highlights: ['91% accuracy with DenseNet169', 'Research paper published'],
    tags: ['Deep Learning', 'CNNs', 'Bi-LSTM', 'DenseNet169', 'Computer Vision'],
  },
  {
    icon: 'trend',
    name: 'Churn Prediction',
    github: 'https://github.com/vignesh/churn-prediction',
    desc: 'Unsupervised learning model for 4M records of unlabeled financial data. EDA and feature engineering to create 15+ domain-specific features. Trained XGBoost, GBM and Random Forest models.',
    highlights: ['15% detection improvement', 'LogLoss: 0.28'],
    tags: ['XGBoost', 'GBM', 'Random Forest', 'Feature Engineering'],
  },
  {
    icon: 'vignesh',
    name: 'vignesh Trend',
    github: 'https://github.com/vignesh/churn-prediction',
    desc: 'Unüberwachtes Lernmodell für 4 Mio. unbeschriftete Finanzdatensätze. EDA und Feature-Engineering für 15+ domänenspezifische Features. XGBoost, GBM und Random Forest.',
    highlights: ['15% bessere Erkennung', 'LogLoss: 0.28'],
    tags: ['Mallya', 'GBM', 'Random', 'Features'],
  },
]

export const de: Translations = {
  nav: { start: 'Start', about: 'Über', skills: 'Skills', techstack: 'Stack', projects: 'Projekte', experience: 'Werdegang', blog: 'Blog', contact: 'Kontakt' },
  hero: {
    eyebrow: 'AI / ML ENGINEER · RALEIGH, NC',
    greeting: 'Hallo, ich bin',
    buildPrefix: 'Ich bin',
    typed: ['AI/ML Engineer', 'Fullstack-Entwickler', 'koffeinbetrieben'],
    lead: 'Ich entwerfe und entwickle intelligente Systeme — von ML-Modellen bis zu durchdachten Full-Stack-Produkten.',
    ctaPrimary: 'Projekte ansehen',
    ctaGhost: 'Kontakt',
    photo: 'Dein Foto\nhier',
    available: 'Verfügbar für neue Projekte',
  },
  marquee: ['MACHINE LEARNING', 'FULLSTACK', 'PYTHON', 'REACT', 'LLM SYSTEMS', 'MLOPS', 'HUMAN'],
  about: {
    tag: '01 — Über mich',
    title: 'Ich verbinde maschinelles Lernen mit sauberem Produkt-Engineering.',
    p1: 'Ich bin Vignesh Mallya, AI/ML Engineer mit einer Leidenschaft dafür, Modelle in echte Produkte zu verwandeln.',
    p2: 'Wenn ich nicht gerade Modelle trainiere oder Interfaces gestalte, lese ich über Systeme, koche gerne und versuche, ein etwas besserer Mensch zu sein.',
    cards: [
      { icon: 'edu',      title: 'NC State University',    meta: 'MS Informatik • GPA 4.0/4.0',                        period: 'Aug 2024 – Mai 2026' },
      { icon: 'work',     title: 'AI/ML Intern @ Gigamon', meta: 'Aufbau von Chatbot-Frameworks & RAG-Systemen',       period: 'Mai 2025 – Heute' },
      { icon: 'location', title: 'Raleigh, NC',            meta: 'Offen für Möglichkeiten in den ganzen USA' },
    ],
  },
  skills: {
    tag: '02 — Fähigkeiten',
    title: 'Werkzeuge & Technologien',
    groups: [
      { name: 'Machine Learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'LangChain'] },
      { name: 'Sprachen',         items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Go'] },
      { name: 'Fullstack',        items: ['React', 'Node.js', 'FastAPI', 'Next.js', 'PostgreSQL'] },
      { name: 'MLOps & Cloud',    items: ['Docker', 'Kubernetes', 'AWS', 'MLflow', 'Airflow'] },
    ],
  },
  techstack: { tag: '03 — Tech-Stack', title: 'Mein Tech-Stack', subtitle: 'Wirf die Logos herum — Physik inklusive. Ziehen zum Spielen.', items: TECH_ITEMS },
  projects: { tag: '04 — Projekte', title: 'Ausgewählte Arbeiten', subtitle: 'Ein paar Dinge, die ich gebaut habe.', viewAll: 'Mehr auf GitHub', items: PROJECTS_DE },
  experience: {
    tag: '05 — Werdegang',
    title: 'Beruflicher Weg',
    items: [
      { role: 'AI/ML Intern',           org: 'Gigamon',          period: '2025 — Heute', desc: 'Aufbau einheitlicher Chatbot-Frameworks und RAG-Systeme für Enterprise-Observability.' },
      { role: 'Machine Learning Eng.',  org: 'Freelance',        period: '2023 — 2025',  desc: 'Modelle für Vision und NLP. Aufbau von MLOps-Pipelines und Deployment-Infrastruktur.' },
      { role: 'Fullstack Developer',    org: 'Frühe Projekte',   period: '2021 — 2023',  desc: 'End-to-End-Produktentwicklung mit React, Node und Python. Erste Schritte in angewandtem ML.' },
    ],
  },
  blog: {
    tag: '06 — Blog', title: 'Gedanken & Notizen', subtitle: 'Schreiben über ML, Engineering und das Menschsein.',
    readMore: 'Lesen', readTime: 'Min. Lesezeit',
    items: [
      { title: 'RAG-Systeme, die wirklich funktionieren', date: 'Mai 2026',    min: 8, excerpt: 'Was ich beim Bauen produktionsreifer Retrieval-Pipelines gelernt habe.' },
      { title: 'Von der Forschung zur Produktion',        date: 'März 2026',   min: 6, excerpt: 'Die Lücke zwischen Notebook und Live-System — und wie man sie schließt.' },
      { title: 'Bleib menschlich beim Bauen',             date: 'Januar 2026', min: 4, excerpt: 'Eine Notiz darüber, warum Empathie das beste Engineering-Werkzeug ist.' },
    ],
    soon : {
    eyebrow: 'Demnächst verfügbar',
    heading: 'Hier schreibe ich auf, was ich lerne',
    body:    'Ich baue diesen Bereich auf, um Einblicke zu teilen — technische Tiefgänge, schnelle Tipps aus Nebenprojekten und Notizen aus allem, was ich lese. Kein Füllmaterial, nur das, was ich gerne früher gefunden hätte.',
    chips: [
      { icon: '⚙️', label: 'Technische Tiefgänge'  },
      { icon: '🔍', label: 'Dinge, die ich herausgefunden habe' },
      { icon: '📖', label: 'Notizen & Erkenntnisse' },
    ],
    notifyPrefix:    'In der Zwischenzeit findest du mich auf',
    notifyLinkLabel: 'LinkedIn',
    notifyUrl:       'https://www.linkedin.com/in/v-mallya/', // ← update to your real URL
    notifySuffix:    '.',
  }
  },
  contact: {
    tag: '07 — Kontakt', title: 'Lass uns etwas\nbauen.', subtitle: 'Offen für Festanstellung, Freelance und gute Gespräche.',
    emailLabel: 'E-Mail', email: 'vignesh.mallya315@gmail.com', socialLabel: 'Sozial', cta: 'Nachricht senden',
    socials: [
      { label: 'GitHub',   handle: '@vigmallya',    icon: 'github',   url: 'https://github.com/vigmallya' },
      { label: 'LinkedIn', handle: 'in/v-mallya',  icon: 'linkedin', url: 'https://www.linkedin.com/in/v-mallya/' },
      { label: 'Twitter',  handle: '@vignesh',    icon: 'twitter',  url: 'https://twitter.com/vignesh' },
    ],
  },
  footer: { tagline: 'Gebaut mit Code, Kaffee und Neugier.', rights: 'Alle Rechte vorbehalten.' },
  a11y: { theme: 'Design wechseln', lang: 'Sprache wechseln' },
}

export const en: Translations = {
  nav: { start: 'Start', about: 'About', skills: 'Skills', techstack: 'Stack', projects: 'Projects', experience: 'Experience', blog: 'Blog', contact: 'Contact' },
  hero: {
    eyebrow: 'AI / ML ENGINEER · RALEIGH, NC',
    greeting: "Hi, I'm",
    buildPrefix: "I'm",
    typed: ['an AI/ML Engineer', 'a Fullstack Developer', 'powered by caffeine'],
    lead: 'I design and build intelligent systems — from ML models to thoughtful full-stack products.',
    ctaPrimary: 'View projects',
    ctaGhost: 'Contact',
    photo: 'Your photo\nhere',
    available: 'Available for new projects',
  },
  marquee: ['MACHINE LEARNING', 'FULLSTACK', 'PYTHON', 'REACT', 'LLM SYSTEMS', 'MLOPS', 'HUMAN'],
  about: {
    tag: '01 — About',
    title: 'I bridge machine learning with clean product engineering.',
    p1: "I'm Vignesh Mallya, an AI/ML engineer with a passion for turning models into real products.",
    p2: "When I'm not training models or crafting interfaces, I read about systems, cook, and try to be a slightly better human being.",
    cards: [
      { icon: 'edu',      title: 'NC State University',    meta: 'MS Computer Science • GPA 4.0/4.0',           period: 'Aug 2024 – May 2026' },
      { icon: 'work',     title: 'AI/ML Intern @ Gigamon', meta: 'Building unified chatbot frameworks & RAG systems', period: 'May 2025 – Present' },
      { icon: 'location', title: 'Based in Raleigh, NC',   meta: 'Open to opportunities across the US' },
    ],
  },
  skills: {
    tag: '02 — Skills',
    title: 'Tools & technologies',
    groups: [
      { name: 'Machine Learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Hugging Face', 'LangChain'] },
      { name: 'Languages',        items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Go'] },
      { name: 'Fullstack',        items: ['React', 'Node.js', 'FastAPI', 'Next.js', 'PostgreSQL'] },
      { name: 'MLOps & Cloud',    items: ['Docker', 'Kubernetes', 'AWS', 'MLflow', 'Airflow'] },
    ],
  },
  techstack: { tag: '03 — Tech Stack', title: 'My Tech Stack', subtitle: 'Toss the logos around — physics included. Drag to play.', items: TECH_ITEMS },
  projects: { tag: '04 — Projects', title: 'Selected work', subtitle: "A few things I've built.", viewAll: 'View More on GitHub', items: PROJECTS_EN },
  experience: {
    tag: '05 — Experience',
    title: 'Career path',
    items: [
      { role: 'AI/ML Intern',          org: 'Gigamon',        period: '2025 — Present', desc: 'Building unified chatbot frameworks and RAG systems for enterprise observability.' },
      { role: 'Machine Learning Eng.', org: 'Freelance',      period: '2023 — 2025',   desc: 'Developed models for vision and NLP. Built MLOps pipelines and deployment infrastructure.' },
      { role: 'Fullstack Developer',   org: 'Early projects', period: '2021 — 2023',   desc: 'End-to-end product development with React, Node and Python. First steps into applied ML.' },
    ],
  },
  blog: {
    tag: '06 — Blog', title: 'Thoughts & notes', subtitle: 'Writing about ML, engineering and being human.',
    readMore: 'Read', readTime: 'min read',
    items: [
      { title: 'RAG systems that actually work', date: 'May 2026', min: 8, excerpt: 'What I learned building production-grade retrieval pipelines.' },
      { title: 'From research to production',    date: 'Mar 2026', min: 6, excerpt: 'The gap between notebook and live system — and how to close it.' },
      { title: 'Stay human while you build',     date: 'Jan 2026', min: 4, excerpt: 'A note on why empathy is the best engineering tool.' },
    ],
    soon : {
      eyebrow: 'Coming soon',
      heading: 'Where I write about what I learn',
      body:    "I'm building this space to share write-ups on things I find interesting — technical deep-dives, quick tips from side projects, and notes from things I've read. No fluff, just the stuff I wish I'd found earlier.",
      chips: [
        { icon: '⚙️', label: 'Dev deep-dives'        },
        { icon: '🔍', label: 'Things I figured out'  },
        { icon: '📖', label: 'Notes & learnings'     },
      ],
      notifyPrefix:    'Check back soon — or find me on',
      notifyLinkLabel: 'LinkedIn',
      notifyUrl:       'https://www.linkedin.com/in/v-mallya/', // ← update to your real URL
      notifySuffix:    'in the meantime.',
    }
  },
  contact: {
    tag: '07 — Contact', title: "Let's build\nsomething.", subtitle: 'Open to full-time, freelance and good conversations.',
    emailLabel: 'Email', email: 'vignesh.mallya315@gmail.com', socialLabel: 'Social', cta: 'Send a message',
    socials: [
      { label: 'GitHub',   handle: '@vigmallya',   icon: 'github',   url: 'https://github.com/vigmallya' },
      { label: 'LinkedIn', handle: 'in/v-mallya', icon: 'linkedin', url: 'https://www.linkedin.com/in/v-mallya/' },
      { label: 'Twitter',  handle: '@vignesh',   icon: 'twitter',  url: 'https://twitter.com/vignesh' },
    ],
  },
  footer: { tagline: 'Built with code, coffee and curiosity.', rights: 'All rights reserved.' },
  a11y: { theme: 'Switch theme', lang: 'Switch language' },
}

export const i18n = { de, en }
