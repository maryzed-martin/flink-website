import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { LOGO_VIEWBOX, ASTERISK, LETTERS } from './logo-paths.js'
import PixelSprite from './PixelSprite.jsx'
import { DINO, DINO_STEP } from '../game/sprites.js'
import { FOOTER } from '../sitemap.js'
import Logo from './Logo.jsx'

const DinoRun = lazy(() => import('../game/DinoRun.jsx'))

function WalkingDino({ onOpen }) {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(false)
  const [dir, setDir] = useState(1)
  const lastX = useRef(null)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setStep((v) => !v), 180)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <motion.button
      onClick={onOpen}
      className="group absolute top-[4.6%] left-0 z-10 w-[72px] -translate-y-full cursor-pointer md:w-[112px]"
      aria-label="Play Monday Run, a tiny game"
      animate={reduce ? { x: '8vw' } : { x: ['4vw', '78vw', '4vw'] }}
      transition={reduce ? { duration: 0 } : { duration: 26, ease: 'linear', repeat: Infinity, times: [0, 0.5, 1] }}
      onUpdate={(l) => {
        // face the way it walks
        const x = parseFloat(l.x)
        if (lastX.current !== null && x !== lastX.current) { const d = x > lastX.current ? 1 : -1; if (d !== dir) setDir(d) }
        lastX.current = x
      }}
    >
      <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-lime px-3 py-1 text-[13px] font-semibold text-ink opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        Play Monday Run
      </span>
      <span className="block" style={{ transform: `scaleX(${dir})` }}>
        <PixelSprite sprite={step ? DINO_STEP : DINO} className="w-full" />
      </span>
    </motion.button>
  )
}

export default function Footer() {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const spin = useTransform(scrollYProgress, [0.4, 1], [-120, 0])
  const scale = useTransform(scrollYProgress, [0.4, 1], [0.94, 1])

  return (
    <footer ref={ref} className="on-dark relative bg-[#141414] text-cloud">
      {/* The link block scrolls up and over the wordmark, which waits pinned at the bottom (as on plane.so). */}
      <div className="relative z-10 rounded-b-[40px] bg-ink shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)] md:rounded-b-[56px]">
        <div className="mx-auto max-w-[1320px] px-5 pt-24 pb-14 md:px-8">
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <Logo tone="#EDEDF2" className="h-8 w-auto" />
              <p className="mt-6 max-w-[28ch] text-[19px] font-semibold leading-snug tracking-[-0.02em]">
                The working day, in one place. Built for our own office first.
              </p>
              <a href="#contact" className="press mt-6 inline-flex rounded-full bg-lime px-6 py-3 text-[15px] font-semibold text-ink">Book a demo</a>
            </div>
            {FOOTER.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className="eyebrow text-cloud/55">{c.title}</p>
                <ul className="mt-5 space-y-3">
                  {c.links.map(([label, href]) => (
                    <li key={label}><a href={href} className="text-[15px] text-cloud/85 transition-colors duration-150 hover:text-lime">{label}</a></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="mt-20 flex flex-col gap-4 border-t border-cloud/10 pt-6 text-[14px] text-cloud/60 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>© {new Date().getFullYear()} Flink</span>
              <a href="#terms" className="hover:text-lime">Terms</a>
              <a href="#privacy" className="hover:text-lime">Privacy policy</a>
              <a href="#security" className="hover:text-lime">Security</a>
            </div>
            <span className="font-pixel text-[16px] uppercase tracking-[0.04em]">There’s a dinosaur down there</span>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 z-0 px-3 pt-16 pb-3 md:pt-24">
        <motion.div style={{ scale, transformOrigin: 'bottom center' }} className="relative">
          <WalkingDino onOpen={() => setOpen(true)} />
          <svg viewBox="1 0 112 30" className="block h-auto w-full overflow-visible" aria-hidden="true">
            <motion.path d={ASTERISK} fill="#B6DD4A" style={{ rotate: spin, transformBox: 'fill-box', transformOrigin: 'center' }} />
            {LETTERS.map((l) => <path key={l.key} d={l.d} fill="#EDEDF2" />)}
          </svg>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-ink/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <motion.div role="dialog" aria-modal="true" aria-labelledby="run-title"
              className="w-full max-w-[640px] rounded-[28px] bg-white p-5 text-ink shadow-float md:p-7"
              initial={{ y: 20, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 10, scale: 0.98, opacity: 0, transition: { duration: 0.15 } }}
              transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
              onClick={(e) => e.stopPropagation()}>
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-grey">Easter egg</p>
                  <h2 id="run-title" className="mt-1 text-[24px] font-semibold tracking-[-0.02em]">Monday Run</h2>
                  <p className="text-[15px] text-grey">Jump over the meetings. Space, the up arrow or a tap.</p>
                </div>
                <button onClick={close} autoFocus className="press grid size-10 shrink-0 place-items-center rounded-full bg-cloud text-[18px]" aria-label="Close Monday Run">×</button>
              </div>
              <Suspense fallback={<div className="aspect-[320/120] w-full animate-pulse rounded-[18px] bg-cloud" />}>
                <DinoRun onClose={close} />
              </Suspense>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}
