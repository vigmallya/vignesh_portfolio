import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Translations } from '@/types'
import { SectionTag } from '@/components/shared/SectionTag'

gsap.registerPlugin(ScrollTrigger)

interface Props { t: Translations }

export function Experience({ t }: Props) {
  const e   = t.experience
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.set('.exp-row', { clearProps: 'all' })
    const ctx = gsap.context(() => {
      gsap.from('.exp-row', {
        y: 36, opacity: 0, duration: 0.7, stagger: 0.14, ease: 'power3.out',
        clearProps: 'transform',
        onComplete: () => gsap.set('.exp-row', { clearProps: 'all' }),
        scrollTrigger: {
          trigger: '.exp-list',
          start: 'top 87%',
          toggleActions: 'play none none none',
        },
      })
    }, ref)
    return () => ctx.revert()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t])

  return (
    <section ref={ref} className="section experience" id="experience" data-screen-label="Experience">
      <div className="container">
        <div className="sec-head">
          <SectionTag>{e.tag}</SectionTag>
          <h2 className="sec-title">{e.title}</h2>
        </div>
        <div className="exp-list">
          {e.items.map((it, i) => (
            <div className="exp-row" key={i}>
              <div className="exp-period">{it.period}</div>
              <div className="exp-body">
                <h3 className="exp-role">{it.role}</h3>
                <div className="exp-org">{it.org}</div>
                <p className="exp-desc">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
