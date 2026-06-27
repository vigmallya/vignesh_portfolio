import { useState, useEffect } from 'react'

export function useTypewriter(
  words: string[],
  { typeSpeed = 95, deleteSpeed = 45, holdMs = 1500, gapMs = 350 } = {},
) {
  const [text, setText] = useState(words[0] ?? '')

  useEffect(() => {
    if (!words.length) return
    let wi = 0
    let ci = words[0].length
    let deleting = false
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const w = words[wi] ?? ''
      if (!deleting) {
        ci++
        setText(w.slice(0, ci))
        if (ci >= w.length) { deleting = true; timer = setTimeout(tick, holdMs); return }
      } else {
        ci--
        setText(w.slice(0, ci))
        if (ci <= 0) { deleting = false; wi = (wi + 1) % words.length; timer = setTimeout(tick, gapMs); return }
      }
      timer = setTimeout(tick, deleting ? deleteSpeed : typeSpeed)
    }

    timer = setTimeout(tick, holdMs)
    return () => clearTimeout(timer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words.join('|')])

  return text
}
