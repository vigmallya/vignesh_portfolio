import { useState, useEffect } from 'react'
import type { Translations, Lang, Theme } from '@/types'
import { SunIcon, MoonIcon } from '@/components/shared/icons'

interface Props {
  t: Translations
  lang: Lang; setLang: (l: Lang) => void
  theme: Theme; setTheme: (t: Theme) => void
}

const NAV_KEYS = ['start','about','skills','techstack','projects','experience','blog','contact'] as const

export function Nav({ t, lang, setLang, theme, setTheme }: Props) {
  const [scrolled,  setScrolled]  = useState(false)
  const [active,    setActive]    = useState('start')
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Highlight active section via IntersectionObserver
  useEffect(() => {
    const sections = NAV_KEYS.map(k => document.getElementById(k)).filter(Boolean) as HTMLElement[]
    if (!sections.length) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <a href="#start" className="nav-logo" onClick={closeMenu}>
          <span className="mono-chip">VM</span>
          Vignesh Mallya
        </a>

        {/* Desktop nav links */}
        <div className="nav-links">
          {NAV_KEYS.map(k => (
            <a key={k} href={`#${k}`} className={active === k ? 'active' : ''}>
              {t.nav[k as keyof typeof t.nav]}
            </a>
          ))}
        </div>

        {/* Desktop controls */}
        <div className="nav-right">
          <div className="lang-pill" role="group" aria-label={t.a11y.lang}>
            <button className={lang === 'de' ? 'on' : ''} onClick={() => setLang('de')}>DE</button>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
          </div>
          <button
            className="theme-btn"
            aria-label={t.a11y.theme}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>

        {/* Hamburger — mobile only */}
        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Backdrop */}
      <div
        className={`drawer-backdrop${menuOpen ? ' visible' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Slide-out drawer */}
      <div
        className={`mobile-drawer${menuOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav className="drawer-nav">
          {NAV_KEYS.map(k => (
            <a
              key={k}
              href={`#${k}`}
              className={`drawer-link${active === k ? ' active' : ''}`}
              onClick={closeMenu}
            >
              {t.nav[k as keyof typeof t.nav]}
            </a>
          ))}
        </nav>

        <div className="drawer-controls">
          <div className="lang-pill" role="group" aria-label={t.a11y.lang}>
            <button className={lang === 'de' ? 'on' : ''} onClick={() => { setLang('de') }}>DE</button>
            <button className={lang === 'en' ? 'on' : ''} onClick={() => { setLang('en') }}>EN</button>
          </div>
          <button
            className="theme-btn"
            aria-label={t.a11y.theme}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </>
  )
}
