import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Fade + slide up entrance for a section container. */
export function useScrollEntrance(selector?: string) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const targets = selector
        ? gsap.utils.toArray<Element>(selector, el)
        : [el]

      targets.forEach((t, i) => {
        gsap.from(t, {
          y: 44,
          opacity: 0,
          duration: 0.75,
          delay: i * 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: t,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        })
      })
    }, el)

    return () => ctx.revert()
  }, [selector])

  return ref
}
