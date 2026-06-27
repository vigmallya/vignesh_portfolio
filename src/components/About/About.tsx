import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import type { Translations } from '@/types'
import { SectionTag } from '@/components/shared/SectionTag'
import { AboutCardIcon } from '@/components/shared/icons'

gsap.registerPlugin(ScrollTrigger)

interface Props { t: Translations }

export function About({ t }: Props) {
  const a   = t.about
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-main > *', {
        y: 40, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-main', start: 'top 85%', toggleActions: 'play none none none' },
      })
      gsap.from('.about-panel-row', {
        x: 30, opacity: 0, duration: 0.65, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-panel', start: 'top 88%', toggleActions: 'play none none none' },
      })
    }, ref)
    return () => ctx.revert()
  }, [t])

  return (
    <section ref={ref} className="section about" id="about" data-screen-label="About">
      <div className="container about-grid">
        <div className="about-main">
          <SectionTag>{a.tag}</SectionTag>
          <h2 className="sec-title">{a.title}</h2>
          <p className="about-p">{a.p1}</p>
          <p className="about-p dim">{a.p2}</p>
        </div>

        <div className="about-side">
          <div className="about-panel">
            {a.cards.map((c, i) => (
              <div className="about-panel-row" key={i}>
                <span className={`about-panel-icon ${c.icon}`}>
                  <AboutCardIcon name={c.icon} />
                </span>
                <div className="about-panel-body">
                  <h4>{c.title}</h4>
                  <p className="about-panel-meta">{c.meta}</p>
                  {c.period && <p className="about-panel-period">{c.period}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
