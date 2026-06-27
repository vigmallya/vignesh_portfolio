import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Translations } from '@/types'
import { SectionTag } from '@/components/shared/SectionTag'

gsap.registerPlugin(ScrollTrigger)

interface Props { t: Translations }

export function Blog({ t }: Props) {
  const b   = t.blog
  console.log('Blog component rendered with translations:', b)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-item', {
        y: 30, opacity: 0, duration: 0.65, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.blog-list', start: 'top 87%', toggleActions: 'play none none none' },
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
        <div className="blog-list">
          {b.items.map((post, i) => (
            <a className="blog-item" key={i} href="#">
              <div className="blog-meta">
                <span className="blog-date">{post.date}</span>
                <span className="blog-dot">·</span>
                <span className="blog-time">{post.min} {b.readTime}</span>
              </div>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <span className="blog-read">{b.readMore} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
