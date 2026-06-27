import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import type { Translations } from '@/types'
import { useTypewriter } from '@/hooks/useTypewriter'

interface Props { t: Translations }

export function Hero({ t }: Props) {
  const h  = t.hero
  const typed = useTypewriter(h.typed)
  const ref   = useRef<HTMLElement>(null)

  // GSAP entrance: title + lead slide up on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(['.hero-title', '.eyebrow', '.hero-typing', '.hero-lead', '.hero-cta', '.hero-available'], {
        y: 36, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.15,
      })
      gsap.from('.hero-right', {
        scale: 0.88, opacity: 0, duration: 1.1, ease: 'power3.out', delay: 0.3,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <header ref={ref} className="hero" id="start" data-screen-label="Hero">
      <div className="hero-grid" />

      <div className="hero-inner">
        <div className="hero-left">
          <div className="eyebrow">
            <span className="dot" />
            {h.eyebrow}
          </div>

          <h1 className="hero-title">
            {h.greeting}<br />
            <span>Vignesh</span> <span className="dim">Mallya.</span>
          </h1>

          <div className="hero-typing">
            <span className="pre">{h.buildPrefix}&nbsp;</span>
            <span className="key">{typed}</span>
            <span className="cursor" />
          </div>

          <p className="hero-lead">{h.lead}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn-primary">{h.ctaPrimary} →</a>
            <a href="#contact"  className="btn-ghost">{h.ctaGhost}</a>
          </div>

          <div className="hero-available">
            <span className="pulse" />
            {h.available}
          </div>
        </div>

        <div className="hero-right">
          <div className="orb-ring" />
          <div className="orb" />
          <div className="hero-photo">
            <img
              src="/images/Vignesh_Mallya_Profile_Picture.webp"
              alt="Vignesh Mallya"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',       // fills the circle without squishing
                objectPosition: 'center center', // keeps face visible — adjust if needed
                display: 'block',
                transform: 'scale(1.2) scaleX(1.35)',        // ← zooms in 30% — increase to taste
              }}
            />
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="hero-marquee">
        <div className="marquee-track">
          {[0, 1].map(dup => (
            <div className="marquee-group" key={dup} aria-hidden={dup === 1}>
              {t.marquee.map((m, i) => (
                <span key={i} className={i % 3 === 2 ? 'accent' : ''}>
                  {m} <span className="star">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
