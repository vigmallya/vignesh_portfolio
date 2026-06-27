import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Translations } from '@/types'
import { SectionTag } from '@/components/shared/SectionTag'

gsap.registerPlugin(ScrollTrigger)

interface Props { t: Translations }

interface PhysBall {
  mesh: THREE.Mesh
  x: number; y: number      // physics coords (px, origin top-left)
  vx: number; vy: number
  r: number                 // radius in px
}

/** Make a canvas texture with the tech name as fallback label */
function makeNameTexture(name: string): THREE.CanvasTexture {
  const SIZE = 256
  const c = document.createElement('canvas')
  c.width = SIZE; c.height = SIZE
  const cx = c.getContext('2d')!
  // circle clip
  cx.beginPath(); cx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2); cx.clip()
  // gradient background
  const g = cx.createRadialGradient(SIZE*0.35, SIZE*0.3, SIZE*0.05, SIZE/2, SIZE/2, SIZE/2)
  g.addColorStop(0, '#1e3a6e'); g.addColorStop(1, '#0a1326')
  cx.fillStyle = g; cx.fillRect(0, 0, SIZE, SIZE)
  // label
  const short = name.length > 9 ? name.slice(0, 8) + '…' : name
  cx.fillStyle = '#2979ff'
  cx.font = `700 ${Math.round(SIZE * 0.17)}px "JetBrains Mono", monospace`
  cx.textAlign = 'center'; cx.textBaseline = 'middle'
  cx.fillText(short, SIZE / 2, SIZE / 2)
  // rim
  cx.strokeStyle = 'rgba(41,121,255,0.5)'; cx.lineWidth = 4
  cx.beginPath(); cx.arc(SIZE/2, SIZE/2, SIZE/2 - 3, 0, Math.PI*2); cx.stroke()
  return new THREE.CanvasTexture(c)
}

export function Techstack({ t }: Props) {
  const ts      = t.techstack
  const wrapRef = useRef<HTMLDivElement>(null)
  const secRef  = useRef<HTMLElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current!
    let W = wrap.clientWidth
    let H = wrap.clientHeight
    const REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // ── Three.js setup ──
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(W, H)
    renderer.setClearColor(0x000000, 0)
    wrap.appendChild(renderer.domElement)

    const scene = new THREE.Scene()

    // OrthographicCamera: world coords = pixel coords (origin top-left)
    // worldX = physX - W/2,  worldY = H/2 - physY
    const makeCamera = () =>
      new THREE.OrthographicCamera(-W/2, W/2, H/2, -H/2, 0.1, 1000)
    let camera = makeCamera()
    camera.position.set(0, 0, 200)

    // Lighting
    scene.add(new THREE.AmbientLight(0x7aaeff, 0.55))
    const dir = new THREE.DirectionalLight(0xffffff, 1.1)
    dir.position.set(200, 300, 400)
    scene.add(dir)
    const pt = new THREE.PointLight(0x2979ff, 0.7, 1200)
    pt.position.set(-100, -100, 300)
    scene.add(pt)

    // ── Ball physics + meshes ──
    const GRAV = 1500, REST = 0.55, FRICTION = 0.92
    const balls: PhysBall[] = []
    const loader = new THREE.TextureLoader()

    function buildRadius() {
      return Math.max(26, Math.min(50, Math.min(W, H) * 0.042))
    }

    function buildBalls() {
      // remove old meshes
      balls.forEach(b => scene.remove(b.mesh))
      balls.length = 0
      const r = buildRadius()
      const geo = new THREE.SphereGeometry(r, 32, 24)

      ts.items.forEach((item, i) => {
        const fallbackTex = makeNameTexture(item.name)
        const mat = new THREE.MeshPhongMaterial({
          map: fallbackTex,
          shininess: 85,
          specular: new THREE.Color(0x2979ff),
          emissive: new THREE.Color(0x0a1a3a),
          emissiveIntensity: 0.4,
        })
        const mesh = new THREE.Mesh(geo, mat)
        // random start position spread across upper half
        const x = Math.random() * (W - 2 * r) + r
        const y = Math.random() * H * 0.35 + r
        mesh.position.set(x - W/2, H/2 - y, (Math.random() - 0.5) * 4)
        scene.add(mesh)
        balls.push({ mesh, x, y, vx: (Math.random()-0.5)*40, vy: 0, r })

        // try real logo
        loader.load(
          item.file,
          tex => { mat.map = tex; mat.needsUpdate = true },
          undefined,
          () => { /* keep fallback */ }
        )
      })
    }
    buildBalls()

    // ── Pointer drag ──
    const ptr = { x: -9999, y: -9999, down: false, drag: null as PhysBall | null, px: 0, py: 0 }
    const mouse2D = (e: MouseEvent | TouchEvent) => {
      const rc = wrap.getBoundingClientRect()
      const cx = (e instanceof TouchEvent ? e.touches[0].clientX : e.clientX) - rc.left
      const cy = (e instanceof TouchEvent ? e.touches[0].clientY : e.clientY) - rc.top
      return { x: cx, y: cy }
    }
    const onDown = (e: MouseEvent | TouchEvent) => {
      const p = mouse2D(e); ptr.x = p.x; ptr.y = p.y; ptr.px = p.x; ptr.py = p.y; ptr.down = true
      for (const b of balls) { if (Math.hypot(b.x - p.x, b.y - p.y) < b.r) { ptr.drag = b; break } }
    }
    const onMove = (e: MouseEvent | TouchEvent) => {
      const p = mouse2D(e)
      const isInside = p.x >= 0 && p.x <= W && p.y >= 0 && p.y <= H
      if (!ptr.down && !isInside) {
        ptr.x = -9999; ptr.y = -9999
        return
      }
      ptr.px = ptr.x; ptr.py = ptr.y; ptr.x = p.x; ptr.y = p.y
      if (ptr.drag) e.preventDefault()
    }
    const onUp = () => {
      if (ptr.drag) { ptr.drag.vx = (ptr.x - ptr.px) * 12; ptr.drag.vy = (ptr.y - ptr.py) * 12 }
      ptr.down = false; ptr.drag = null
    }
    const onLeave = () => { ptr.x = -9999; ptr.y = -9999; ptr.drag = null; ptr.down = false }

    renderer.domElement.addEventListener('mousedown', onDown)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    renderer.domElement.addEventListener('mouseleave', onLeave)
    renderer.domElement.addEventListener('touchstart', onDown as any, { passive: true })
    renderer.domElement.addEventListener('touchmove', onMove as any, { passive: false })
    renderer.domElement.addEventListener('touchend', onUp)

    // ── Physics step ──
    let last = performance.now()
    function step(dt: number) {
      for (const b of balls) {
        if (ptr.drag === b) { b.x = ptr.x; b.y = ptr.y; b.vx = 0; b.vy = 0 }
        else {
          b.vy += GRAV * dt
          // repel from pointer
          if (ptr.x > -900 && !ptr.drag) {
            const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), R = 130
            if (d < R && d > 0.01) { const f = (1 - d/R) * 2600; b.vx += (dx/d)*f*dt; b.vy += (dy/d)*f*dt }
          }
          b.x += b.vx * dt; b.y += b.vy * dt
          if (b.x - b.r < 0)  { b.x = b.r;   b.vx = -b.vx * REST }
          if (b.x + b.r > W)  { b.x = W-b.r; b.vx = -b.vx * REST }
          if (b.y - b.r < 0)  { b.y = b.r;   b.vy = -b.vy * REST }
          if (b.y + b.r > H)  { b.y = H-b.r; b.vy = -b.vy * REST; b.vx *= FRICTION }
        }
        b.mesh.position.x = b.x - W/2
        b.mesh.position.y = H/2 - b.y
        b.mesh.rotation.x += b.vy * dt * 0.012
        b.mesh.rotation.z -= b.vx * dt * 0.012
      }
      // sphere-sphere collision
      for (let i = 0; i < balls.length; i++) {
        for (let j = i+1; j < balls.length; j++) {
          const a = balls[i], c = balls[j]
          const dx = c.x-a.x, dy = c.y-a.y
          const d = Math.hypot(dx,dy), mn = a.r+c.r
          if (d < mn && d > 0.01) {
            const nx = dx/d, ny = dy/d, ov = (mn-d)/2
            if (ptr.drag!==a) { a.x -= nx*ov; a.y -= ny*ov }
            if (ptr.drag!==c) { c.x += nx*ov; c.y += ny*ov }
            const dvx = c.vx-a.vx, dvy = c.vy-a.vy, vn = dvx*nx+dvy*ny
            if (vn < 0) {
              const imp = -(1+REST)*vn/2
              if (ptr.drag!==a) { a.vx -= imp*nx; a.vy -= imp*ny }
              if (ptr.drag!==c) { c.vx += imp*nx; c.vy += imp*ny }
            }
          }
        }
      }
    }

    // ── Resize ──
    const onResize = () => {
      W = wrap.clientWidth; H = wrap.clientHeight
      renderer.setSize(W, H)
      camera = makeCamera(); camera.position.set(0, 0, 200)
      dir.position.set(W*0.3, H*0.3, 400)
      balls.forEach(b => { b.r = buildRadius() })
    }
    window.addEventListener('resize', onResize)

    // ── Animate ──
    let raf = 0
    function animate(now: number) {
      let dt = (now - last) / 1000; last = now; if (dt > 0.04) dt = 0.04
      step(dt)
      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }

    if (REDUCE) {
      for (let k = 0; k < 200; k++) step(0.03)
      renderer.render(scene, camera)
    } else {
      raf = requestAnimationFrame(animate)
    }

    // GSAP entrance
    gsap.from(wrapRef.current, {
      opacity: 0, y: 30, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: wrapRef.current, start: 'top 88%', toggleActions: 'play none none none' },
    })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      renderer.dispose()
      if (wrap.contains(renderer.domElement)) wrap.removeChild(renderer.domElement)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ts.items.length])

  return (
    <section ref={secRef} className="section techstack" id="techstack" data-screen-label="Techstack">
      <div className="container">
        <div className="sec-head">
          <SectionTag>{ts.tag}</SectionTag>
          <h2 className="sec-title">{ts.title}</h2>
          <p className="sec-sub">{ts.subtitle}</p>
        </div>
        <div className="ballpit" ref={wrapRef}>
          <div className="ballpit-hint">
            {t.a11y.lang === 'Switch language' ? '↘ Drag & throw' : '↘ Ziehen & werfen'}
          </div>
        </div>
      </div>
    </section>
  )
}
