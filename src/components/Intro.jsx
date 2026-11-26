import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { LOGO_VIEWBOX, ASTERISK, LETTERS, TM } from './logo-paths.js'

const EASE = [0.77, 0, 0.175, 1]
const SPREAD = [-26, -13, 0, 13, 26]

function seenThisSession() {
  try { return sessionStorage.getItem('flink-intro') === '1' } catch { return false }
}
function markSeen() {
  try { sessionStorage.setItem('flink-intro', '1') } catch { /* storage can be off; the intro just plays again */ }
}

/**
 * Opening sequence: the asterisk lands first, the letters arrive spread wide,
 * then everything snaps into the real wordmark and the curtain lifts.
 */
export default function Intro({ onDone }) {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => !reduce && !seenThisSession())

  useEffect(() => {
    if (!show) { onDone?.(); return }
    document.documentElement.style.overflow = 'hidden'
    const finish = () => setShow(false)
    const t = setTimeout(finish, 2900)
    const skip = () => finish()
    window.addEventListener('keydown', skip, { once: true })
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', skip)
      document.documentElement.style.overflow = ''
    }
  }, [show, onDone])

  return (
    <AnimatePresence onExitComplete={() => { markSeen(); onDone?.() }}>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink cursor-pointer"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.75, ease: EASE } }}
          onClick={() => setShow(false)}
          role="presentation"
        >
          <svg viewBox={LOGO_VIEWBOX} className="w-[min(72vw,760px)] overflow-visible" aria-label="Flink">
            {LETTERS.map((l, i) => (
              <motion.path
                key={l.key}
                d={l.d}
                fill="#EDEDF2"
                initial={{ opacity: 0, x: SPREAD[i] * 1.2, y: 4 }}
                animate={{
                  opacity: [0, 1, 1],
                  x: [SPREAD[i] * 1.2, SPREAD[i], 0],
                  y: [4, 0, 0],
                }}
                transition={{
                  duration: 1.55,
                  times: [0, 0.35, 1],
                  delay: 0.45 + i * 0.07,
                  ease: EASE,
                }}
              />
            ))}
            <motion.path
              d={ASTERISK}
              fill="#B6DD4A"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              initial={{ x: 49, scale: 0.4, rotate: -120, opacity: 0 }}
              animate={{
                x: [49, 49, 0],
                scale: [0.4, 2.1, 1],
                rotate: [-120, 0, 180],
                opacity: [0, 1, 1],
              }}
              transition={{ duration: 1.9, times: [0, 0.3, 1], ease: EASE }}
            />
            {TM.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                fill="#B6DD4A"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.95, duration: 0.3 }}
              />
            ))}
          </svg>
          <motion.p
            className="absolute bottom-10 left-1/2 -translate-x-1/2 font-pixel text-[14px] tracking-[0.1em] text-cloud/60 uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            Opening the office
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
