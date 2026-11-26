import { useEffect, useRef, useState } from 'react'
import { DINO, DINO_STEP, MEETING, CLOUD, PALETTE, drawSprite } from './sprites.js'

const W = 320
const H = 120
const GROUND = 96

/** Monday Run: the footer easter egg. Jump over meetings. Space, up arrow or tap. */
export default function DinoRun({ onClose }) {
  const ref = useRef(null)
  const [msg, setMsg] = useState('Press space or tap to start')

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    ctx.imageSmoothingEnabled = false
    let best = 0
    try { best = Number(localStorage.getItem('flink-run-best') || 0) } catch { /* fine */ }

    const reset = () => ({ y: 0, vy: 0, obs: [], t: 0, speed: 130, next: 1.2, score: 0, alive: true, started: false, clouds: [{ x: 40, y: 18 }, { x: 200, y: 30 }] })
    let s = reset()

    const jump = () => {
      if (!s.alive) { s = reset(); s.started = true; setMsg(''); return }
      if (!s.started) { s.started = true; setMsg('') }
      if (s.y === 0) s.vy = -250
    }
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.code === 'Space' || e.key === 'ArrowUp') { e.preventDefault(); jump() }
    }
    window.addEventListener('keydown', onKey)
    canvas.addEventListener('pointerdown', jump)

    let raf, last = performance.now()
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (s.started && s.alive) {
        s.t += dt
        s.speed = Math.min(300, 130 + s.t * 7)
        s.score += dt * 10
        s.vy += 760 * dt
        s.y = Math.min(0, s.y + s.vy * dt)
        if (s.y === 0) s.vy = 0
        s.next -= dt
        if (s.next <= 0) {
          const stack = Math.random() < 0.3 ? 2 : 1
          s.obs.push({ x: W + 10, stack })
          s.next = 0.75 + Math.random() * 1.1 - Math.min(0.35, s.t * 0.01)
        }
        s.obs.forEach((o) => { o.x -= s.speed * dt })
        s.obs = s.obs.filter((o) => o.x > -20)
        s.clouds.forEach((c) => { c.x -= s.speed * 0.2 * dt; if (c.x < -30) c.x = W + 10 })
        // hitbox
        const dx = 30, dy = GROUND - 22 + s.y
        for (const o of s.obs) {
          const oh = 14 * o.stack
          if (dx + 34 > o.x + 2 && dx + 8 < o.x + 10 && dy + 20 > GROUND - oh) {
            s.alive = false
            const sc = Math.floor(s.score)
            if (sc > best) { best = sc; try { localStorage.setItem('flink-run-best', String(best)) } catch { /* fine */ } }
            setMsg(`You missed the meeting. ${sc} points. Space or tap to try again`)
          }
        }
      }

      ctx.fillStyle = '#EDEDF2'; ctx.fillRect(0, 0, W, H)
      s.clouds.forEach((c) => drawSprite(ctx, CLOUD, c.x, c.y, 2))
      ctx.fillStyle = PALETTE.D
      ctx.fillRect(0, GROUND, W, 1)
      for (let x = (-(s.t * s.speed) % 14 + 14) % 14; x < W; x += 14) ctx.fillRect(x, GROUND + 4, 4, 1)
      s.obs.forEach((o) => { for (let k = 0; k < o.stack; k++) drawSprite(ctx, MEETING, o.x, GROUND - 14 * (k + 1), 2) })
      const step = s.alive && s.started && s.y === 0 && Math.floor(s.t * 10) % 2 === 0
      drawSprite(ctx, step ? DINO_STEP : DINO, 30, GROUND - 22 + s.y, 2)
      ctx.fillStyle = PALETTE.D
      ctx.font = '8px Silkscreen, monospace'
      ctx.fillText(`HI ${String(best).padStart(4, '0')}  ${String(Math.floor(s.score)).padStart(4, '0')}`, W - 104, 14)
    }
    raf = requestAnimationFrame(frame)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', onKey); canvas.removeEventListener('pointerdown', jump) }
  }, [onClose])

  return (
    <div>
      <canvas ref={ref} width={W} height={H} className="pixelated block aspect-[320/120] w-full touch-none rounded-[18px]" aria-label="Monday Run. Jump over meetings with space, the up arrow or a tap." role="img" />
      <p className="mt-3 h-5 text-center font-pixel text-[14px] uppercase tracking-[0.12em] text-ink" aria-live="polite">{msg}</p>
    </div>
  )
}
