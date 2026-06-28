// ============================================================
// TypeScript interfaces for all i18n data
// ============================================================

export interface NavT {
  start: string
  about: string
  skills: string
  techstack: string
  projects: string
  experience: string
  blog: string
  contact: string
}

export interface HeroT {
  eyebrow: string
  greeting: string
  buildPrefix: string
  typed: string[]
  lead: string
  ctaPrimary: string
  ctaGhost: string
  photo: string
  available: string
}

export interface AboutCard {
  icon: 'edu' | 'work' | 'location'
  title: string
  meta: string
  period?: string
}

export interface AboutT {
  tag: string
  title: string
  p1: string
  p2: string
  cards: AboutCard[]
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface SkillsT {
  tag: string
  title: string
  groups: SkillGroup[]
}

export interface TechItem {
  name: string
  file: string
}

export interface TechstackT {
  tag: string
  title: string
  subtitle: string
  hint: string
  items: TechItem[]
}

export interface ProjectItem {
  icon: string
  name: string
  github: string
  desc: string
  highlights: string[]
  tags: string[]
}

export interface ProjectsT {
  tag: string
  title: string
  subtitle: string
  viewAll: string
  items: ProjectItem[]
}

export interface ExperienceItem {
  role: string
  org: string
  period: string
  desc: string
}

export interface ExperienceT {
  tag: string
  title: string
  items: ExperienceItem[]
}

export interface BlogPost {
  title: string
  date: string
  min: number
  excerpt: string
}

export interface BlogT {
  tag: string
  title: string
  subtitle: string
  readMore: string
  readTime: string
  items: BlogPost[]
  soon:  BlogSoon 
}

export interface Social {
  label: string
  handle: string
  icon: string
  url: string
}

export interface ContactT {
  tag: string
  title: string
  subtitle: string
  emailLabel: string
  email: string
  socialLabel: string
  cta: string
  socials: Social[]
}

export interface FooterT {
  tagline: string
  rights: string
}

export interface A11yT {
  theme: string
  lang: string
}

export interface BlogSoon {
  eyebrow: string
  heading: string
  body: string
  chips: { icon: string; label: string }[]
  notifyPrefix: string
  notifyLinkLabel: string
  notifyUrl: string
  notifySuffix: string
}

export interface Translations {
  nav: NavT
  hero: HeroT
  marquee: string[]
  about: AboutT
  skills: SkillsT
  techstack: TechstackT
  projects: ProjectsT
  experience: ExperienceT
  blog: BlogT
  contact: ContactT
  footer: FooterT
  a11y: A11yT
}

export type Lang = 'de' | 'en'
export type Theme = 'dark' | 'light'
