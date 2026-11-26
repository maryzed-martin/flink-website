import { memo, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from 'motion/react'
import Arrow from './Arrow.jsx'
import PixelSprite from './PixelSprite.jsx'
import { BLOB, BLOB_BLINK } from '../game/sprites.js'
import dashCeo from '../assets/img/dash-ceo-top.webp'
import fiveMin from '../assets/img/m-fivemin.webp'

const WORDS = ['meetings', 'rooms', 'tasks', 'leave', 'overtime', 'contracts', 'files', 'purchases', 'new people']

const RotatingWord = memo(function RotatingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 1800)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-grid h-[1.5em] min-w-[7.5em] overflow-hidden align-top leading-[1.5]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[i]}
          className="col-start-1 row-start-1 font-semibold leading-[1.5] text-ink"
          initial={{ y: '100%', opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(4px)' }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
})

const TOASTS = [
  { who: 'AN', tone: 'bg-plum', text: 'Ana approved your leave for 19 to 23 October' },
  { who: 'SB', tone: 'bg-ink', text: 'Sala B is available now. Book it for 30 minutes?' },
  { who: '*', tone: 'bg-lime text-ink', text: 'New game of the week: Paper Plane Catch' },
  { who: 'TR', tone: 'bg-plum', text: 'Tara is running 10 minutes late to Q4 planning' },
]

const LiveToast = memo(function LiveToast() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TOASTS.length), 3200)
    return () => clearInterval(t)
  }, [])
  const t = TOASTS[i]
  return (
    <div className="pointer-events-none absolute -top-5 right-[8%] z-20 w-[min(80%,400px)] lg:right-[22%]" aria-live="off">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          className="flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-5 text-[14.5px] text-cloud shadow-float"
          initial={{ y: -12, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -8, opacity: 0, scale: 0.98 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.25 }}
        >
          <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-semibold text-cloud ${t.tone}`}>{t.who}</span>
          <span className="truncate">{t.text}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  )
})

const Blinker = memo(function Blinker() {
  const [blink, setBlink] = useState(false)
  useEffect(() => {
    let t
    const loop = () => {
      t = setTimeout(() => { setBlink(true); setTimeout(() => setBlink(false), 140); loop() }, 2200 + Math.random() * 2400)
    }
    loop()
    return () => clearTimeout(t)
  }, [])
  return <PixelSprite sprite={blink ? BLOB_BLINK : BLOB} className="size-full" />
})

function HeroScreen() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -3]), { stiffness: 100, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 5]), { stiffness: 100, damping: 18 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end start'] })
  const flatten = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const rotX = useTransform([rx, flatten], ([a, f]) => a * f)
  const rotY = useTransform([ry, flatten], ([a, f]) => a * f)

  const onMove = (e) => {
    if (reduce) return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={() => { mx.set(0); my.set(0) }} className="relative [perspective:1600px]">
      <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="relative will-change-transform">
        <LiveToast />
        <div className="overflow-hidden rounded-[28px] bg-white p-1.5 shadow-float ring-1 ring-ink/5">
          <img src={dashCeo} alt="The CEO dashboard in Flink: decisions waiting, today's meetings, projects and what needs attention." className="block w-full rounded-[22px]" width="1688" height="1080" />
        </div>
        <motion.img
          src={fiveMin}
          alt="A Flink dialog: Five minutes left. No one has booked Sala B after you, so you can extend by 15 minutes."
          className="absolute -bottom-10 -left-1 w-[46%] max-w-[300px] rounded-[18px] shadow-float md:-left-14"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        />
        <div className="absolute -top-[58px] left-[12%] w-[64px] floaty md:-top-[74px] md:w-[80px]">
          <Blinker />
        </div>
      </motion.div>
    </div>
  )
}

export default function Hero({ ready }) {
  const item = {
    hidden: { opacity: 0, y: 18 },
    show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i, duration: 0.7, ease: [0.23, 1, 0.32, 1] } }),
  }
  return (
    <section id="top" className="relative mx-auto grid min-h-[100dvh] max-w-[1320px] grid-cols-1 items-center gap-14 px-5 pt-28 pb-24 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:pt-24">
      <div className="max-w-[560px]">
        <motion.p custom={0} variants={item} initial="hidden" animate={ready ? 'show' : 'hidden'}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 text-[15px] font-semibold text-ink shadow-soft">
          <span className="relative grid size-6 place-items-center rounded-full bg-lime" aria-hidden="true"><span className="size-2 rounded-full bg-ink" /></span>
          The work hub for teams of 20 to 200
        </motion.p>
        <motion.h1 custom={1} variants={item} initial="hidden" animate={ready ? 'show' : 'hidden'}
          className="text-[42px] font-semibold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[54px] xl:text-[64px]">
          Built for our own office.{' '}
          <span className="relative whitespace-nowrap">
            <span className="relative z-10">Ready for yours.</span>
            <motion.span aria-hidden="true" className="absolute inset-x-[-4px] bottom-[0.06em] top-[0.52em] -z-0 origin-left rounded-[6px] bg-lime"
              initial={{ scaleX: 0 }} animate={{ scaleX: ready ? 1 : 0 }} transition={{ delay: 0.75, duration: 0.7, ease: [0.77, 0, 0.175, 1] }} />
          </span>
        </motion.h1>
        <motion.p custom={2} variants={item} initial="hidden" animate={ready ? 'show' : 'hidden'}
          className="mt-7 max-w-[48ch] text-[19px] leading-relaxed text-grey">
          Flink brings meetings and rooms, tasks, leave, timesheets, documents, purchasing and HR into one workspace, with a dashboard tailored to each role.
        </motion.p>
        <motion.div custom={3} variants={item} initial="hidden" animate={ready ? 'show' : 'hidden'} className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#day" className="press group inline-flex items-center gap-3 rounded-full bg-ink py-3 pl-6 pr-3 text-[16px] font-semibold text-cloud">
            See a day in Flink
            <span className="grid size-9 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:rotate-45"><Arrow down /></span>
          </a>
          <a href="#fun" className="press inline-flex items-center gap-3 rounded-full bg-white py-3 pl-3 pr-6 text-[16px] font-semibold text-ink shadow-soft">
            <span className="size-7"><PixelSprite sprite={BLOB} className="size-full" /></span>
            Try the game of the week
          </a>
        </motion.div>
        <motion.p custom={4} variants={item} initial="hidden" animate={ready ? 'show' : 'hidden'} className="mt-10 text-[16px] leading-[1.5] text-grey">
          One place for <RotatingWord />
        </motion.p>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ delay: 0.25, duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        className="relative mt-16 lg:mt-0 lg:-mr-24 xl:-mr-40"
      >
        <HeroScreen />
      </motion.div>
    </section>
  )
}
