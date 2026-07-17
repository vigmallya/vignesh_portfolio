import { useState, useEffect } from 'react'
import { i18n } from '@/i18n'
import type { Lang, Theme } from '@/types'
import { LoaderOverlay } from '@/components/Loader/LoaderOverlay'
import { Nav }        from '@/components/Nav/Nav'
import { Hero }       from '@/components/Hero/Hero'
import { About }      from '@/components/About/About'
import { Skills }     from '@/components/Skills/Skills'
import TechStack      from '@/components/Techstack/Techstack'
import { Projects }   from '@/components/Projects/Projects'
import { Experience } from '@/components/Experience/Experience'
import { Blog }       from '@/components/Blog/Blog'
import { Contact }    from '@/components/Contact/Contact'
import { Footer }     from '@/components/Footer/Footer'
import { AIQuiz }     from '@/components/AIQuiz/AIQuiz'
import { Analytics } from "@vercel/analytics/react"

export function App() {
  const [loaded, setLoaded]   = useState(false)
  const [lang,   setLang]     = useState<Lang>(() => {
    try {
      const stored = localStorage.getItem('vm_lang')
      if (stored === 'de' || stored === 'en') return stored
    } catch (e) {
      console.warn('localStorage is not available:', e)
    }
    return 'de'
  })
  const [theme,  setTheme]    = useState<Theme>(() => {
    try {
      const stored = localStorage.getItem('vm_theme')
      if (stored === 'dark' || stored === 'light') return stored
    } catch (e) {
      console.warn('localStorage is not available:', e)
    }
    return 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('vm_theme', theme)
    } catch (e) {
      console.warn('localStorage is not available:', e)
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    try {
      localStorage.setItem('vm_lang', lang)
    } catch (e) {
      console.warn('localStorage is not available:', e)
    }
  }, [lang])

  const t = i18n[lang]

  return (
    <>
      {!loaded && <LoaderOverlay onDone={() => setLoaded(true)} lang={lang} />}
      <div className="site">
        <Nav t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
        <main>
          <Hero       t={t} />
          <About      t={t} />
          <Skills     t={t} />
          <TechStack  t={t} />
          <Projects   t={t} />
          <Experience t={t} />
          <Blog       t={t} />
          <Contact    t={t} />
        </main>
        <Footer t={t} />
      </div>
      {loaded && <AIQuiz lang={lang} />}
      <Analytics />
    </>
  )
}
