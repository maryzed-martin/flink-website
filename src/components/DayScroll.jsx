import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import dashEmployee from '../assets/img/dash-employee.webp'
import dashCeo from '../assets/img/dash-ceo.webp'
import rooms from '../assets/img/rooms.webp'
import meetings from '../assets/img/meetings.webp'
import board from '../assets/img/board.webp'
import mFind from '../assets/img/m-findroom.webp'
import mLate from '../assets/img/m-late.webp'
import mFive from '../assets/img/m-fivemin.webp'

const STEPS = [
  {
    time: '08:58', title: 'Start the day with everything in view.',
    text: 'Meetings, tasks, shared files and pending decisions on one screen, arranged for your role.',
    img: dashEmployee, alt: 'Employee dashboard with today’s meetings, tasks and shared files.', 
  },
  {
    time: '09:24', title: 'Find a free room in seconds.',
    text: 'Enter the number of people and the duration. Flink shows what is available and books it, with your arrival confirmed automatically.',
    img: rooms, alt: 'The Rooms page with five rooms and which ones are free.', modal: mFind, modalAlt: 'Three rooms available for 2 people, 30 minutes.',
  },
  {
    time: '10:20', title: 'Let the meeting know you’re running late.',
    text: 'Choose 5, 10 or 15 minutes. Attendees are notified, the room is held for you and the end time stays the same.',
    img: meetings, alt: 'The week view of meetings.', modal: mLate, modalAlt: 'Running late dialog with 5, 10 and 15 minute options.',
  },
  {
    time: '11:45', title: 'Plan work alongside your team.',
    text: 'A board for every project, and My board for everything assigned to you across all of them.',
    img: board, alt: 'A project board with To do, In progress, In review and Done.',
  },
  {
    time: '13:30', title: 'Take a break with the game of the week.',
    text: 'A new game every Monday, two plays per day and a weekly leaderboard. Optional, quick and a good reason to come back.',
    img: dashEmployee, alt: 'The game of the week, Paper Plane Catch, on the dashboard.', focus: { scale: 1.75, pos: '62% 71%' },
  },
  {
    time: '15:10', title: 'Approve requests in one click.',
    text: 'Leave, purchases and director’s office bookings arrive in one list. Approving takes one click. Declining requires a reason.',
    img: dashCeo, alt: 'The CEO dashboard with four decisions waiting.', focus: { scale: 1.5, pos: '42% 30%' },
  },
  {
    time: '16:55', title: 'Extend a meeting when you need more time.',
    text: 'Five minutes before the end, Flink offers 15 more minutes if the room is free. If it isn’t, Flink suggests another room.',
    img: rooms, alt: 'The Rooms page.', modal: mFive, modalAlt: 'Five minutes left dialog offering to extend by 15 minutes.',
  },
]

function Screen({ step, i }) {
  const f = step.focus ?? { scale: 1, pos: '50% 0%' }
  return (
    <div className="relative">
      <div className="relative aspect-[1688/1080] overflow-hidden rounded-[26px] bg-white p-1.5 shadow-float ring-1 ring-ink/5">
        <div className="relative size-full overflow-hidden rounded-[20px] bg-cloud">
          <AnimatePresence initial={false}>
            <motion.img
              key={i}
              src={step.img}
              alt={step.alt}
              className="absolute inset-0 size-full object-cover"
              style={{ objectPosition: f.pos, transformOrigin: f.pos }}
              initial={{ opacity: 0, filter: 'blur(6px)', scale: f.scale * 1.03 }}
              animate={{ opacity: 1, filter: 'blur(0px)', scale: f.scale }}
              exit={{ opacity: 0, filter: 'blur(6px)' }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            />
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence mode="wait">
        {step.modal && (
          <motion.img
            key={`m-${i}`}
            src={step.modal}
            alt={step.modalAlt}
            className="absolute -bottom-8 right-6 w-[44%] max-w-[330px] rounded-[20px] shadow-float"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.18 } }}
            transition={{ type: 'spring', duration: 0.6, bounce: 0.2, delay: 0.15 }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function Step({ step, i, active, setActive }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    // The step whose text crosses the middle of the screen becomes the active one.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(i) }, { rootMargin: '-45% 0px -45% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [i, setActive])
  const on = active === i
  return (
    <div ref={ref} className="flex min-h-[78vh] items-center">
      <motion.div
        animate={{ opacity: on ? 1 : 0.18, y: on ? 0 : 12, filter: on ? 'blur(0px)' : 'blur(1.5px)' }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        className="max-w-[460px]"
      >
        <span className="inline-flex rounded-full bg-ink px-3 py-1.5 font-pixel text-[16px] leading-none text-lime tabular">{step.time}</span>
        <h3 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] xl:text-[40px]">{step.title}</h3>
        <p className="mt-4 text-[18px] leading-relaxed text-grey">{step.text}</p>
      </motion.div>
    </div>
  )
}

export default function DayScroll() {
  const [active, setActive] = useState(0)

  return (
    <section id="day" aria-label="A day in Flink">
      {/* Desktop: text blocks scroll past and fade, the screen beside them stays and changes (as on Workvivo HQ). */}
      <div className="mx-auto hidden max-w-[1320px] px-8 lg:block">
        <div className="pt-28">
          <p className="eyebrow text-grey">A day in Flink</p>
          <h2 className="mt-3 max-w-[18ch] text-[52px] font-semibold leading-[1.02] tracking-[-0.035em]">One working day, start to finish.</h2>
        </div>
        <div className="grid grid-cols-[0.8fr_1.2fr] gap-16">
          <div className="pb-[20vh]">
            {STEPS.map((s, i) => <Step key={s.time} step={s} i={i} active={active} setActive={setActive} />)}
          </div>
          <div className="relative">
            <div className="sticky top-0 flex h-[100dvh] items-center">
              <div className="w-full">
                <Screen step={STEPS[active]} i={active} />
                <div className="mt-14 flex justify-center gap-2" aria-hidden="true">
                  {STEPS.map((s, i) => (
                    <span key={s.time} className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === active ? 'w-8 bg-ink' : 'w-1.5 bg-ink/20'}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile and tablet: the same day as a simple stack. */}
      <div className="mx-auto max-w-[720px] px-5 py-24 lg:hidden">
        <p className="eyebrow text-grey">A day in Flink</p>
        <h2 className="mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.035em]">One working day, start to finish.</h2>
        <ol className="mt-10 space-y-16">
          {STEPS.map((s, i) => (
            <li key={s.time}>
              <span className="inline-flex rounded-full bg-ink px-3 py-1.5 font-pixel text-[16px] leading-none text-lime">{s.time}</span>
              <h3 className="mt-4 text-[24px] font-semibold leading-tight tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-grey">{s.text}</p>
              <div className="mt-6"><Screen step={s} i={i} /></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
