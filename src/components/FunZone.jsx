import { useMemo, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import PlaneGame from '../game/PlaneGame.jsx'
import PixelSprite from './PixelSprite.jsx'
import { BLOB } from '../game/sprites.js'

const PLAYS_PER_DAY = 2
const STORE = 'flink-plane-v1'
const COLLEAGUES = [
  { id: 'an', name: 'Ana Nikolić', initials: 'AN', score: 5480 },
  { id: 'ik', name: 'Ivan Kovač', initials: 'IK', score: 4900 },
  { id: 'tr', name: 'Tara Radulović', initials: 'TR', score: 3760 },
  { id: 'lp', name: 'Lejla Pervan', initials: 'LP', score: 3310 },
]

const today = () => new Date().toISOString().slice(0, 10)
function load() {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) || '{}')
    return { best: v.best ?? 0, day: v.day ?? today(), used: v.day === today() ? v.used ?? 0 : 0 }
  } catch { return { best: 0, day: today(), used: 0 } }
}
function save(v) { try { localStorage.setItem(STORE, JSON.stringify(v)) } catch { /* private mode: progress lives for this visit only */ } }
const fmt = (n) => n.toLocaleString('de-DE')

export default function FunZone() {
  const [store, setStore] = useState(load)
  const [running, setRunning] = useState(false)
  const [last, setLast] = useState(null)
  const left = Math.max(0, PLAYS_PER_DAY - store.used)

  const start = () => {
    const next = { ...store, day: today(), used: store.used + 1 }
    setStore(next); save(next)
    setLast(null)
    setRunning(true)
  }

  const end = useCallback((score) => {
    setRunning(false)
    setLast(score)
    setStore((s) => {
      const next = { ...s, best: Math.max(s.best, score) }
      save(next)
      return next
    })
  }, [])

  const board = useMemo(() => {
    const you = { id: 'you', name: 'You', initials: 'YOU', score: store.best, you: true }
    return [...COLLEAGUES, you].sort((a, b) => b.score - a.score)
  }, [store.best])
  const rank = board.findIndex((r) => r.you) + 1

  return (
    <section id="fun" className="on-dark relative bg-ink py-28 text-cloud md:py-36" aria-labelledby="fun-title" style={{ '--bg': '#1F1F1F' }}>
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="font-pixel text-[16px] uppercase tracking-[0.06em] text-lime">Fun zone</p>
            <h2 id="fun-title" className="mt-3 max-w-[15ch] text-[36px] font-semibold leading-[1.03] tracking-[-0.035em] md:text-[56px]">
              A reason to look forward to Monday.
            </h2>
          </div>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-cloud/70 lg:justify-self-end">
            A new game appears on the dashboard every Monday, with two plays per day and a weekly leaderboard that resets each week. This is this week’s game. A round takes 45 seconds.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-[0.7fr_1.5fr_0.8fr]">
          {/* About the game */}
          <div className="flex flex-col rounded-[28px] bg-ink-2 p-7 ring-1 ring-cloud/5">
            <span className="w-fit rounded-full bg-lime px-3 py-1 text-[14px] font-semibold text-ink">Game of the week</span>
            <h3 className="mt-5 text-[28px] font-semibold tracking-[-0.03em]">Paper Plane Catch</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-cloud/70">Catch the paper planes before they land. Three misses end the round.</p>
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-ink-3/60 px-4 py-3 text-[15px]">
              <span className="flex gap-1.5" aria-hidden="true">
                {Array.from({ length: PLAYS_PER_DAY }).map((_, i) => (
                  <span key={i} className={`size-4 rounded-full transition-colors ${i < left ? 'bg-lime' : 'bg-cloud/15'}`} />
                ))}
              </span>
              {left} of {PLAYS_PER_DAY} plays left today
            </div>
            <p className="mt-4 text-[15px] text-cloud/60">
              {store.best > 0 ? <>Your best {fmt(store.best)} · {rank}{['st', 'nd', 'rd'][rank - 1] ?? 'th'} this week</> : 'No score yet this week'}
            </p>
            <div className="mt-auto pt-8">
              <button onClick={start} disabled={running}
                className="press w-full rounded-full bg-lime py-3.5 text-[17px] font-semibold text-ink disabled:opacity-60">
                {running ? 'Playing…' : left > 0 ? (last != null ? 'Play again' : 'Play') : 'Play anyway'}
              </button>
              <p className="mt-3 text-center text-[14px] text-cloud/55">Use your mouse, touch or arrow keys</p>
            </div>
          </div>

          {/* The game */}
          <div className="order-first flex items-center rounded-[28px] bg-ink-2 p-3 ring-1 ring-cloud/5 lg:order-none">
           <div className="relative w-full">
            <PlaneGame running={running} onEnd={end} />
            <AnimatePresence>
              {!running && (
                <motion.div
                  className="absolute inset-0 grid place-items-center rounded-[22px] bg-ink/55 px-6 backdrop-blur-[2px]"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <div className="text-center">
                    {last != null ? (
                      <>
                        <p className="font-pixel text-[16px] uppercase tracking-[0.06em] text-lime">Round over</p>
                        <p className="mt-2 text-[44px] font-semibold tracking-[-0.03em]">{fmt(last)}</p>
                        <p className="mt-1 text-[15px] text-cloud/75">
                          {last === 0 ? 'No planes this time. They’re quicker than they look.' : last >= store.best ? 'A new personal best.' : `Your best is still ${fmt(store.best)}.`}
                          {left === 0 && ' In Flink, your next play unlocks tomorrow. Here, you can play again.'}
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="mx-auto w-16"><PixelSprite sprite={BLOB} className="w-full" /></div>
                        <p className="mt-4 font-pixel text-[16px] uppercase tracking-[0.06em] text-lime">Ready when you are</p>
                      </>
                    )}
                    <button onClick={start} className="press mt-5 rounded-full bg-cloud px-7 py-3 text-[16px] font-semibold text-ink">
                      {last != null ? 'Play again' : 'Start round'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
           </div>
          </div>

          {/* Weekly board */}
          <div className="rounded-[28px] bg-cloud p-6 text-ink">
            <p className="text-[19px] font-semibold tracking-[-0.02em]">Weekly leaderboard</p>
            <p className="text-[15px] text-grey">Paper Plane Catch · resets on Monday</p>
            <ol className="mt-5 space-y-1.5">
              {board.map((r, i) => (
                <motion.li layout key={r.id} transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
                  className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 ${r.you ? 'bg-lime-soft ring-1 ring-lime' : i === 0 ? 'bg-white' : ''}`}>
                  <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-semibold ${i === 0 ? 'bg-lime text-ink' : r.you ? 'bg-ink text-lime' : 'bg-white text-ink'}`}>{i + 1}</span>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-semibold text-cloud ${r.you ? 'bg-ink' : 'bg-plum'}`}>{r.you ? 'YOU' : r.initials}</span>
                  <span className="flex-1 truncate text-[16px] font-semibold">{r.name}</span>
                  <span className="text-[15px] font-semibold tabular-nums">{r.you && r.score === 0 ? 'Your turn' : fmt(r.score)}</span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
