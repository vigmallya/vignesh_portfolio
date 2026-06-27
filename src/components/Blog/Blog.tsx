import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Translations } from '@/types'
import { SectionTag } from '@/components/shared/SectionTag'

gsap.registerPlugin(ScrollTrigger)

const STYLES = `
.blog-soon {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 72px 40px 64px;
  border: 1px solid var(--border-strong);
  border-radius: 24px;
  background: var(--surface);
  overflow: hidden;
  max-width: 680px;
  margin: 0 auto;
}
.blog-soon-glow {
  position: absolute;
  top: -60px; left: 50%;
  transform: translateX(-50%);
  width: 420px; height: 260px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(41,121,255,0.13) 0%, transparent 70%);
  pointer-events: none;
}
.blog-soon-icon {
  width: 64px; height: 64px;
  border-radius: 18px;
  display: grid; place-items: center;
  background: rgba(41,121,255,0.1);
  border: 1px solid rgba(41,121,255,0.28);
  color: var(--accent-hover);
  margin-bottom: 24px;
  position: relative;
}
.blog-soon-icon::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 22px;
  border: 1px solid rgba(41,121,255,0.18);
  animation: blog-soon-ring 2.4s ease-in-out infinite;
}
@keyframes blog-soon-ring {
  0%, 100% { opacity: 0.3; transform: scale(1);    }
  50%       { opacity: 1;   transform: scale(1.06); }
}
.blog-soon-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 12px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent-hover);
  margin-bottom: 14px;
}
.blog-soon-title {
  font-size: clamp(22px, 3.5vw, 32px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: var(--ink);
  margin-bottom: 18px;
}
.blog-soon-body {
  font-size: 16.5px;
  line-height: 1.7;
  color: var(--ink-dim);
  max-width: 48ch;
  margin-bottom: 32px;
}
.blog-soon-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-bottom: 32px;
}
.blog-soon-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13.5px;
  font-family: 'JetBrains Mono', monospace;
  color: var(--ink-2);
  background: var(--chip-bg);
  border: 1px solid var(--border);
  padding: 8px 16px;
  border-radius: 999px;
  transition: border-color 0.2s, color 0.2s;
}
.blog-soon-chip:hover {
  border-color: rgba(41,121,255,0.5);
  color: var(--accent-hover);
}
.blog-soon-chip-icon { font-size: 15px; }
.blog-soon-notify {
  font-size: 14px;
  color: var(--ink-dim);
}
.blog-soon-link {
  color: var(--accent-hover);
  border-bottom: 1px solid rgba(41,121,255,0.4);
  transition: border-color 0.2s;
}
.blog-soon-link:hover { border-color: var(--accent-hover); }
@media (max-width: 640px) {
  .blog-soon { padding: 48px 24px 44px; border-radius: 18px; }
  .blog-soon-title { font-size: clamp(20px, 6vw, 26px); }
  .blog-soon-body  { font-size: 15px; }
}
`

interface Props { t: Translations }

export function Blog({ t }: Props) {
  const b    = t.blog
  const soon = b.soon      // ← typed strings from i18n, both DE + EN
  const ref  = useRef<HTMLElement>(null)

  useEffect(() => {
    const id = 'blog-soon-styles'
    if (!document.getElementById(id)) {
      const el = document.createElement('style')
      el.id        = id
      el.innerHTML = STYLES
      document.head.appendChild(el)
    }
    return () => document.getElementById('blog-soon-styles')?.remove()
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-soon', {
        y: 30, opacity: 0, duration: 0.75, ease: 'power3.out',
        scrollTrigger: { trigger: '.blog-soon', start: 'top 87%', toggleActions: 'play none none none' },
      })
      gsap.from('.blog-soon-chip', {
        y: 12, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.blog-soon', start: 'top 80%', toggleActions: 'play none none none' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="section blog" id="blog" data-screen-label="Blog">
      <div className="container">
        <div className="sec-head">
          <SectionTag>{b.tag}</SectionTag>
          <h2 className="sec-title">{b.title}</h2>
          <p className="sec-sub">{b.subtitle}</p>
        </div>

        <div className="blog-soon">
          <div className="blog-soon-glow" aria-hidden="true" />

          <div className="blog-soon-icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>

          <p className="blog-soon-label">{soon.eyebrow}</p>
          <h3 className="blog-soon-title">{soon.heading}</h3>
          <p className="blog-soon-body">{soon.body}</p>

          <div className="blog-soon-chips">
            {soon.chips.map(({ icon, label }: { icon: string; label: string }) => (
              <span className="blog-soon-chip" key={label}>
                <span className="blog-soon-chip-icon">{icon}</span>
                {label}
              </span>
            ))}
          </div>

          <p className="blog-soon-notify">
            {soon.notifyPrefix}&nbsp;
            <a href={soon.notifyUrl} target="_blank" rel="noopener noreferrer" className="blog-soon-link">
              {soon.notifyLinkLabel}
            </a>
            &nbsp;{soon.notifySuffix}
          </p>
        </div>
      </div>
    </section>
  )
}