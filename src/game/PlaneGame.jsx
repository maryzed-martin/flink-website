import { useEffect, useRef } from 'react'
import { BLOB, BLOB_BLINK, PLANE, CLOUD, PALETTE, drawSprite } from './sprites.js'

const W = 240
const H = 150
const GROUND = 124
const ROUND_SECONDS = 45
const LIVES = 3

function fmt(n) { return n.toLocaleString('de-DE') }

function ringPixels(r) {
  // Midpoint circle, so the net stays crisp at pixel scale.
  const pts = []
  let x = r, y = 0, err = 1 - r
  while (x >= y) {
    pts.push([x, y], [y, x], [-y, x], [-x, y], [-x, -y], [-y, -x], [y, -x], [x, -y])
    y++
    if (err < 0) err += 2 * y + 1
    else { x--; err += 2 * (y - x) + 1 }
  }
  return pts
}
const RING = ringPixels(6)

/**
 * Paper Plane Catch: move the blob, catch planes in the net before they land.
 * Runs on one canvas; React only hears about the start and the end.
 */
export default function PlaneGame({ running, onEnd, onScore }) {
  const canvasRef = useRef(null)
  const hudTime = useRef(null)
  const hudScore = useRef(null)
  const hudLives = useRef(null)
  const state = useRef(null)
  const onEndRef = useRef(onEnd)
  const onScoreRef = useRef(onScore)
  onEndRef.current = onEnd
  onScoreRef.current = onScore

  // Static scene, drawn once into an offscreen canvas.
  const sceneRef = useRef(null)
  if (!sceneRef.current && typeof document !== 'undefined') {
    const c = document.createElement('canvas')
    c.width = W; c.height = H
    const g = c.getContext('2d')
    const bands = ['#CFE5F1', '#D6E9F3', '#DDEDF5', '#E4F1F7', '#EAF4F8']
    bands.forEach((col, i) => { g.fillStyle = col; g.fillRect(0, Math.round((i * GROUND) / bands.length), W, Math.ceil(GROUND / bands.length) + 1) })
    // grass with teeth
    g.fillStyle = PALETTE.G; g.fillRect(0, GROUND, W, 6)
    g.fillStyle = PALETTE.L
    for (let x = 0; x < W; x += 6) { g.fillRect(x, GROUND - 2, 3, 2); g.fillRect(x, GROUND, 6, 3) }
    g.fillStyle = PALETTE.B; g.fillRect(0, GROUND + 6, W, H - GROUND - 6)
    g.fillStyle = '#6A4628'
    for (let i = 0; i < 26; i++) g.fillRect((i * 37) % W, GROUND + 10 + ((i * 7) % (H - GROUND - 14)), 4, 1)
    // tree
    g.fillStyle = PALETTE.B; g.fillRect(206, GROUND - 22, 5, 22)
    g.fillStyle = '#7FAF2C'; g.fillRect(196, GROUND - 40, 25, 14); g.fillRect(200, GROUND - 46, 17, 6); g.fillRect(193, GROUND - 34, 31, 6)
    g.fillStyle = PALETTE.L; g.fillRect(200, GROUND - 42, 8, 4); g.fillRect(197, GROUND - 36, 6, 3)
    sceneRef.current = c
  }

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.imageSmoothingEnabled = false

    const clouds = [{ x: 20, y: 18, s: 4 }, { x: 120, y: 30, s: 6 }, { x: 190, y: 12, s: 3 }]

    const fresh = () => ({
      t: 0, left: ROUND_SECONDS, score: 0, lives: LIVES,
      px: W / 2 - 10, target: W / 2 - 10, planes: [], pops: [], spawn: 0.6, blinkAt: 2, blink: 0, over: false,
    })
    state.current = fresh()

    const keys = new Set()
    const onKey = (e) => {
      if (!running) return
      if (['ArrowLeft', 'ArrowRight', 'a', 'd', 'A', 'D'].includes(e.key)) {
        e.preventDefault()
        if (e.type === 'keydown') keys.add(e.key.toLowerCase()); else keys.delete(e.key.toLowerCase())
      }
    }
    const toLocal = (clientX) => {
      const r = canvas.getBoundingClientRect()
      return ((clientX - r.left) / r.width) * W - 10
    }
    const onPointer = (e) => { if (running) state.current.target = toLocal(e.clientX) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKey)
    canvas.addEventListener('pointermove', onPointer)
    canvas.addEventListener('pointerdown', onPointer)

    let visible = true
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting }, { threshold: 0.2 })
    io.observe(canvas)

    let raf, last = performance.now()
    const writeHud = (s) => {
      const sec = Math.max(0, Math.ceil(s.left))
      if (hudTime.current) hudTime.current.textContent = `TIME 0:${String(sec).padStart(2, '0')}`
      if (hudScore.current) hudScore.current.textContent = `SCORE ${fmt(s.score)}`
      if (hudLives.current) hudLives.current.textContent = '♥'.repeat(s.lives) + '·'.repeat(LIVES - s.lives)
    }
    writeHud(state.current)

    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      let dt = (now - last) / 1000
      last = now
      if (!visible || document.hidden) return
      dt = Math.min(dt, 0.05)
      const s = state.current

      // clouds drift even when idle
      clouds.forEach((c) => { c.x += c.s * dt; if (c.x > W + 10) c.x = -50 })

      if (running && !s.over) {
        s.t += dt
        s.left -= dt
        const speed = 150
        if (keys.has('arrowleft') || keys.has('a')) s.target = s.px - 30
        if (keys.has('arrowright') || keys.has('d')) s.target = s.px + 30
        s.target = Math.max(2, Math.min(W - 22, s.target))
        const dx = s.target - s.px
        s.px += Math.sign(dx) * Math.min(Math.abs(dx), speed * dt)

        s.spawn -= dt
        const difficulty = Math.min(1, s.t / ROUND_SECONDS)
        if (s.spawn <= 0) {
          const dir = Math.random() < 0.5 ? 1 : -1
          s.planes.push({
            x: 20 + Math.random() * (W - 56), y: -10,
            vx: dir * (6 + Math.random() * 14), vy: 16 + difficulty * 22 + Math.random() * 6,
            phase: Math.random() * 6, flip: dir < 0,
          })
          s.spawn = 1.15 - difficulty * 0.55 + Math.random() * 0.35
        }

        const netX = s.px + 10, netY = GROUND - 20 - 14
        s.planes = s.planes.filter((p) => {
          p.x += p.vx * dt
          p.y += p.vy * dt + Math.sin(s.t * 3 + p.phase) * 0.25
          if (p.x < 0 || p.x > W - 16) p.vx *= -1, p.flip = !p.flip
          const cx = p.x + 8, cy = p.y + 6
          if (Math.hypot(cx - netX, cy - netY) < 13) {
            s.score += 50
            s.pops.push({ x: netX - 8, y: netY - 10, t: 0 })
            return false
          }
          if (p.y > GROUND - 8) {
            s.lives -= 1
            s.pops.push({ x: p.x, y: GROUND - 16, t: 0, miss: true })
            return false
          }
          return true
        })
        s.pops.forEach((p) => { p.t += dt; p.y -= 14 * dt })
        s.pops = s.pops.filter((p) => p.t < 0.9)

        if (s.left <= 0 || s.lives <= 0) {
          s.over = true
          onEndRef.current?.(s.score)
        }
        onScoreRef.current?.(s.score)
        writeHud(s)
      }

      s.blinkAt -= dt
      if (s.blinkAt <= 0) { s.blink = 0.14; s.blinkAt = 2 + Math.random() * 3 }
      s.blink = Math.max(0, s.blink - dt)

      // draw
      ctx.drawImage(sceneRef.current, 0, 0)
      clouds.forEach((c) => drawSprite(ctx, CLOUD, c.x, c.y, 2))
      s.planes.forEach((p) => drawSprite(ctx, PLANE, p.x, p.y, 2, p.flip))

      const bx = Math.round(s.px), by = GROUND - 20
      // net pole and ring
      ctx.fillStyle = PALETTE.D
      ctx.fillRect(bx + 14, by - 8, 1, 10)
      RING.forEach(([x, y]) => ctx.fillRect(bx + 10 + x, by - 14 + y, 1, 1))
      drawSprite(ctx, s.blink > 0 ? BLOB_BLINK : BLOB, bx, by, 2)

      ctx.font = '8px Silkscreen, monospace'
      s.pops.forEach((p) => {
        ctx.fillStyle = p.miss ? PALETTE.R : PALETTE.D
        ctx.fillText(p.miss ? 'MISS' : '+50', Math.round(p.x), Math.round(p.y))
      })
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKey)
      canvas.removeEventListener('pointermove', onPointer)
      canvas.removeEventListener('pointerdown', onPointer)
    }
  }, [running])

  return (
    <div className="relative overflow-hidden rounded-[22px] bg-[#CFE5F1]">
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        className="pixelated block aspect-[240/150] w-full touch-none select-none"
        aria-label="Paper Plane Catch game. Move with the mouse, a finger, or the arrow keys to catch paper planes in the net."
        role="img"
      />
      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between font-pixel text-[14px] uppercase">
        <span ref={hudTime} className="rounded-full bg-ink px-3 py-1 text-lime">TIME 0:45</span>
        <span ref={hudLives} className="rounded-full bg-ink/80 px-3 py-1 tracking-[0.2em] text-rasp [color:#E9A6C9]" aria-hidden="true">♥♥♥</span>
        <span ref={hudScore} className="rounded-full bg-ink px-3 py-1 text-lime">SCORE 0</span>
      </div>
    </div>
  )
}
