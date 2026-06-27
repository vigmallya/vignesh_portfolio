import { useRef, useEffect, useState } from 'react'

interface Props { onDone?: () => void; lang?: 'de' | 'en' }

export function LoaderOverlay({ onDone, lang }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const numRef    = useRef<HTMLSpanElement>(null)
  const [leaving, setLeaving] = useState(false)
  const doneRef = useRef(false)

  const finish = () => {
    if (doneRef.current) return
    doneRef.current = true
    setLeaving(true)
    setTimeout(() => onDone?.(), 720)
  }
  const finishRef = useRef(finish)
  finishRef.current = finish

  useEffect(() => {
    const cv = canvasRef.current!
    const ctx = cv.getContext('2d')!
    const ACCENT = '#1e5fcc', ACCENT_H = '#2979ff'
    let W = 0, H = 0, DPR = 1, floorY = 0, ballR = 0, dropTop = 0, raf = 0

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2)
      W = cv.clientWidth; H = cv.clientHeight
      cv.width = W * DPR; cv.height = H * DPR
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0)
      floorY = H * 0.82
      ballR  = Math.max(18, Math.min(34, Math.min(W, H) * 0.036))
      dropTop = H * 0.12 + ballR
    }
    resize()
    window.addEventListener('resize', resize)

    const GRAV = 2400, REST = 0.78, TOTAL = 3.2
    let y = dropTop, vy = 0, x = W * 0.5
    let squash = 0, floorFlash = 0, flashX = x, settled = false
    const trail: {x:number;y:number}[] = []
    const rings: {x:number;t:number;life:number;max:number}[] = []
    const parts: {x:number;y:number;vx:number;vy:number;life:number;t:number;r:number}[] = []
    let elapsed = 0, last = performance.now(), pct = 0, doneFired = false

    function impact(str: number) {
      squash = Math.min(1, str); floorFlash = Math.min(1, str); flashX = x
      rings.push({ x, t: 0, life: 0.7, max: 60 + str * 120 })
      const n = Math.round(4 + str * 12)
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2
        const sp = (120 + Math.random() * 260) * (0.5 + str)
        parts.push({ x: x + (Math.random() - 0.5) * ballR, y: floorY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.5 + Math.random() * 0.5, t: 0, r: 1 + Math.random() * 2.4 })
      }
    }

    function step(dt: number) {
      if (!settled) {
        vy += GRAV * dt; y += vy * dt
        if (y + ballR >= floorY) {
          y = floorY - ballR
          const iv = Math.abs(vy)
          if (iv > 90) { impact(Math.min(1, iv / 1700)); vy = -vy * REST }
          else { vy = 0; settled = true }
        }
      }
      squash *= Math.pow(0.0008, dt); floorFlash *= Math.pow(0.0009, dt)
      trail.unshift({ x, y }); if (trail.length > 14) trail.pop()
      for (let i = rings.length - 1; i >= 0; i--) { rings[i].t += dt; if (rings[i].t > rings[i].life) rings.splice(i, 1) }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.t += dt; p.vy += GRAV * 0.55 * dt; p.x += p.vx * dt; p.y += p.vy * dt
        if (p.y > floorY) { p.y = floorY; p.vy *= -0.4; p.vx *= 0.6 }
        if (p.t > p.life) parts.splice(i, 1)
      }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)
      const x0 = W * 0.08, x1 = W * 0.92
      const fillX = x0 + (x1 - x0) * (pct / 100)
      // base line
      const baseG = ctx.createLinearGradient(x0, 0, x1, 0)
      baseG.addColorStop(0, 'rgba(30,95,204,0)'); baseG.addColorStop(0.5, 'rgba(78,140,235,0.22)'); baseG.addColorStop(1, 'rgba(30,95,204,0)')
      ctx.save(); ctx.strokeStyle = baseG; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, floorY); ctx.lineTo(x1, floorY); ctx.stroke(); ctx.restore()
      // progress fill
      ctx.save(); ctx.shadowColor = ACCENT_H; ctx.shadowBlur = 18
      const fillG = ctx.createLinearGradient(x0, 0, fillX, 0)
      fillG.addColorStop(0, 'rgba(30,95,204,0.25)'); fillG.addColorStop(1, 'rgba(120,170,235,0.95)')
      ctx.strokeStyle = fillG; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0, floorY); ctx.lineTo(fillX, floorY); ctx.stroke()
      ctx.fillStyle = 'rgba(170,205,255,1)'; ctx.beginPath(); ctx.arc(fillX, floorY, 3, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      // rings
      for (const r of rings) {
        const p = r.t / r.life, rad = r.max * (1 - Math.pow(1 - p, 2)), al = (1 - p) * 0.6
        ctx.save(); ctx.translate(r.x, floorY); ctx.scale(1, 0.26); ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(90,150,255,${al})`; ctx.lineWidth = 2; ctx.stroke(); ctx.restore()
      }
      // shadow
      const hNorm = Math.max(0, Math.min(1, (floorY - (y + ballR)) / (floorY - dropTop)))
      ctx.save(); ctx.translate(x, floorY); ctx.scale(1, 0.24); ctx.beginPath()
      ctx.arc(0, 0, ballR * 1.25 * (1 - hNorm * 0.55), 0, Math.PI * 2)
      ctx.fillStyle = `rgba(0,0,0,${0.5 - hNorm * 0.4})`; ctx.fill(); ctx.restore()
      // trail
      for (let i = trail.length - 1; i > 0; i--) {
        const t = trail[i], a = (1 - i / trail.length) * 0.16
        ctx.beginPath(); ctx.arc(t.x, t.y, ballR * (1 - (i / trail.length) * 0.4), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(41,121,255,${a})`; ctx.fill()
      }
      // particles
      for (const p of parts) { const a = 1 - p.t / p.life; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * a + 0.3, 0, Math.PI * 2); ctx.fillStyle = `rgba(150,190,255,${a})`; ctx.fill() }
      // ball
      const stretch = Math.min(0.32, Math.abs(vy) / 6000)
      ctx.save(); ctx.translate(x, y + squash * ballR * 0.42); ctx.scale(1 + squash * 0.45 - stretch, 1 - squash * 0.45 + stretch)
      ctx.shadowColor = ACCENT_H; ctx.shadowBlur = 34 + floorFlash * 52
      const bg = ctx.createRadialGradient(-ballR * 0.35, -ballR * 0.4, ballR * 0.1, 0, 0, ballR)
      bg.addColorStop(0, '#bcd4ff'); bg.addColorStop(0.35, ACCENT_H); bg.addColorStop(1, ACCENT)
      ctx.beginPath(); ctx.arc(0, 0, ballR, 0, Math.PI * 2); ctx.fillStyle = bg; ctx.fill()
      if (floorFlash > 0.02) {
        ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'lighter'
        const sh = ctx.createRadialGradient(0, 0, 0, 0, 0, ballR)
        sh.addColorStop(0, `rgba(225,238,255,${0.7 * floorFlash})`); sh.addColorStop(0.6, `rgba(150,195,255,${0.35 * floorFlash})`); sh.addColorStop(1, 'rgba(150,195,255,0)')
        ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(0, 0, ballR, 0, Math.PI * 2); ctx.fill(); ctx.globalCompositeOperation = 'source-over'
      }
      ctx.shadowBlur = 0; ctx.beginPath(); ctx.arc(0, 0, ballR - 0.8, Math.PI * 0.15, Math.PI * 0.75)
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore()
    }

    function loop(now: number) {
      let dt = (now - last) / 1000; last = now; if (dt > 0.05) dt = 0.05; elapsed += dt
      step(dt)
      pct = Math.min(100, (elapsed / TOTAL) * 100)
      if (numRef.current) numRef.current.textContent = String(Math.floor(pct))
      if (pct >= 100 && !doneFired) { doneFired = true; if (numRef.current) numRef.current.textContent = '100'; setTimeout(() => finishRef.current(), 260) }
      draw()
      if (!doneFired) raf = requestAnimationFrame(loop)
    }

    const safety = setTimeout(() => finishRef.current(), TOTAL * 1000 + 2600)
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); clearTimeout(safety); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <div className={`loader-stage${leaving ? ' leaving' : ''}`} onClick={finish}>
      <canvas ref={canvasRef} className="loader-canvas" />
      <div className="loader-brand"><b>VIGNESH</b> · Portfolio</div>
      <div className="loader-hud">
        <div className="loader-pct">
          <span className="num" ref={numRef}>0</span>
          <span className="sign">%</span>
        </div>
        <div className="loader-label"><span className="dot" />{lang === 'en' ? 'Loading' : 'Lädt'}</div>
      </div>
      <div className="loader-skip">{lang === 'en' ? 'Click to skip' : 'Klicken zum Überspringen'}</div>
    </div>
  )
}
