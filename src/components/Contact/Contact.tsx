import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Translations } from '@/types'
import { SectionTag } from '@/components/shared/SectionTag'
import { SocialIcon } from '@/components/shared/icons'

gsap.registerPlugin(ScrollTrigger)

interface Props { t: Translations }

export function Contact({ t }: Props) {
  const c   = t.contact
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.set(['.contact-left > *', '.contact-right > *'], { clearProps: 'all' })
    const ctx = gsap.context(() => {
      gsap.from(['.contact-left > *', '.contact-right > *'], {
        y: 36, opacity: 0, duration: 0.75, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 87%',
          toggleActions: 'play none none none',
        },
      })
    }, ref)
    return () => ctx.revert()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t])

  return (
    <section ref={ref} className="section contact" id="contact" data-screen-label="Contact">
      <div className="container contact-grid">
        <div className="contact-left">
          <SectionTag>{c.tag}</SectionTag>
          <h2 className="contact-title">
            {c.title.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
          </h2>
          <p className="contact-sub">{c.subtitle}</p>
          <a href={`mailto:${c.email}`} className="btn-primary big">{c.cta} →</a>
        </div>

        <div className="contact-right">
          <div className="contact-block">
            <span className="cb-label">{c.emailLabel}</span>
            <a href={`mailto:${c.email}`} className="cb-value">{c.email}</a>
          </div>
          <div className="contact-block">
            <span className="cb-label">{c.socialLabel}</span>
            <div className="social-list">
              {c.socials.map(s => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="social-row">
                  <span className="sr-left">
                    <span className="sr-icon"><SocialIcon name={s.icon} /></span>
                    <span className="sr-label">{s.label}</span>
                  </span>
                  <span className="sr-handle">{s.handle} ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
