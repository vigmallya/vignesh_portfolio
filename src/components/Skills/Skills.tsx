import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Translations } from '@/types'
import { SectionTag } from '@/components/shared/SectionTag'

gsap.registerPlugin(ScrollTrigger)

interface Props { t: Translations }

export function Skills({ t }: Props) {
  const s   = t.skills
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    // Kill stale inline styles from previous GSAP run so layout is clean
    gsap.set('.skill-card', { clearProps: 'all' })
    const ctx = gsap.context(() => {
      gsap.from('.skill-card', {
        y: 50, opacity: 0, duration: 0.7, stagger: 0.13, ease: 'power3.out',
        clearProps: 'transform,opacity',
        onComplete: () => gsap.set('.skill-card', { clearProps: 'all' }),
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 87%',
          toggleActions: 'play none none none',
        },
      })
    }, ref)
    return () => ctx.revert()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t])

  return (
    <section ref={ref} className="section skills" id="skills" data-screen-label="Skills">
      <div className="container">
        <div className="sec-head">
          <SectionTag>{s.tag}</SectionTag>
          <h2 className="sec-title">{s.title}</h2>
        </div>
        <div className="skills-grid">
          {s.groups.map((g, gi) => (
            <div className="skill-card" key={g.name}>
              <div className="skill-card-top">
                <span className="skill-num">{String(gi + 1).padStart(2, '0')}</span>
                <h3>{g.name}</h3>
              </div>
              <div className="chips">
                {g.items.map(it => <span className="chip" key={it}>{it}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
