import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Translations } from '@/types'
import { SectionTag } from '@/components/shared/SectionTag'
import { GithubIcon, ProjectIcon } from '@/components/shared/icons'

gsap.registerPlugin(ScrollTrigger)

interface Props { t: Translations }

export function Projects({ t }: Props) {
  const p   = t.projects
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.set('.project-card', { clearProps: 'all' })
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        y: 50, opacity: 0, duration: 0.7, stagger: 0.13, ease: 'power3.out',
        clearProps: 'transform,opacity',
        onComplete: () => gsap.set('.project-card', { clearProps: 'all' }),
        scrollTrigger: {
          trigger: '.projects-grid',
          start: 'top 87%',
          toggleActions: 'play none none none',
        },
      })
    }, ref)
    return () => ctx.revert()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t])

  return (
    <section ref={ref} className="section projects" id="projects" data-screen-label="Projects">
      <div className="container">
        <div className="sec-head">
          <SectionTag>{p.tag}</SectionTag>
          <h2 className="sec-title">{p.title}</h2>
          <p className="sec-sub">{p.subtitle}</p>
        </div>

        <div className="projects-grid">
          {p.items.map((proj, i) => (
            <div className="project-card" key={i}>
              <div className="project-head">
                <span className="project-icon">
                  <ProjectIcon name={proj.icon} />
                </span>
                <h3>{proj.name}</h3>
                <a
                  className="project-gh"
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub — ${proj.name}`}
                >
                  <GithubIcon />
                </a>
              </div>
              <p className="project-desc">{proj.desc}</p>
              <div className="project-highlights">
                {proj.highlights.map(h => <span className="highlight" key={h}>{h}</span>)}
              </div>
              <div className="chips">
                {proj.tags.map(tg => <span className="chip sm" key={tg}>{tg}</span>)}
              </div>
            </div>
          ))}
        </div>

        <div className="projects-foot">
          <a
            className="gh-btn"
            href="https://github.com/vigmallya"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon /> {p.viewAll}
          </a>
        </div>
      </div>
    </section>
  )
}
