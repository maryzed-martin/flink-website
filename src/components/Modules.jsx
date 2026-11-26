import { useState } from 'react'
import { motion } from 'motion/react'
import {
  HouseIcon, CalendarBlankIcon, DoorIcon, KanbanIcon, UsersIcon, ClockIcon, FileTextIcon,
} from '../icons.js'
import dashEmployee from '../assets/img/dash-employee.webp'
import meetings from '../assets/img/meetings.webp'
import rooms from '../assets/img/rooms.webp'
import board from '../assets/img/board.webp'
import dashLegal from '../assets/img/dash-legal.webp'
import dashTeam from '../assets/img/dash-teamlead.webp'
import dashCeo from '../assets/img/dash-ceo.webp'

const CARDS = [
  { Icon: HouseIcon, title: 'Dashboard', text: 'Your day on one screen. Each role starts with its own layout, and everyone can make it theirs.', img: dashEmployee, pos: '50% 0%' },
  { Icon: CalendarBlankIcon, title: 'Calendar and leave', text: 'Meetings by month, week or day. Ask for time off, see who is away and how many days are left.', img: meetings, pos: '50% 20%' },
  { Icon: DoorIcon, title: 'Rooms', text: 'See which rooms are free now, book one in two taps, and let Flink release it if nobody shows up.', img: rooms, pos: '50% 20%' },
  { Icon: KanbanIcon, title: 'Boards', text: 'A board for every project and My board for everything assigned to you, across all of them.', img: board, pos: '50% 20%' },
  { Icon: UsersIcon, title: 'People and contracts', text: 'Profiles, teams and contracts. Legal prepares them, the CEO marks them ready, the signed copy lives here.', img: dashLegal, pos: '60% 25%' },
  { Icon: ClockIcon, title: 'Hours and purchases', text: 'Overtime logged in a minute, purchase requests that go to the right person with the reason attached.', img: dashTeam, pos: '35% 30%' },
  { Icon: FileTextIcon, title: 'Decisions', text: 'Leave, purchases and the director’s office in one list. Approve in one click, decline with a reason.', img: dashCeo, pos: '35% 40%' },
]

function Card({ c, on, onActivate }) {
  const { Icon } = c
  return (
    <motion.li
      layout
      transition={{ type: 'spring', duration: 0.6, bounce: 0.12 }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onActivate()}
      className={`relative overflow-hidden rounded-[28px] ${on ? 'bg-ink text-cloud' : 'bg-white text-ink shadow-soft'}`}
      style={{
        flex: on ? 5 : 1,
        // A soft lime wash at the top, like the profile card on the dashboard.
        backgroundImage: on
          ? 'radial-gradient(120% 60% at 0% 0%, rgba(182,221,74,0.16) 0%, rgba(182,221,74,0) 60%)'
          : 'linear-gradient(180deg, rgba(182,221,74,0.28) 0%, rgba(182,221,74,0.08) 22%, rgba(255,255,255,0) 45%)',
      }}
    >
      <button
        type="button"
        onClick={onActivate}
        onFocus={onActivate}
        aria-expanded={on}
        className="absolute inset-0 z-10 rounded-[28px] text-left"
        aria-label={c.title}
      />
      <div className="relative flex h-full flex-col p-6">
        <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${on ? 'bg-lime text-ink' : 'bg-white/80 text-ink'}`}><Icon size={21} weight="bold" /></span>
        {on ? (
          <motion.div key="open" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.35 }} className="mt-6 flex min-h-0 flex-1 flex-col">
            <p className="text-[28px] font-semibold leading-tight tracking-[-0.03em]">{c.title}</p>
            <p className="mt-2 max-w-[44ch] text-[16px] leading-relaxed text-cloud/75">{c.text}</p>
            <div className="mt-6 min-h-0 flex-1 overflow-hidden rounded-t-[18px] bg-cloud">
              <img src={c.img} alt="" className="size-full object-cover" style={{ objectPosition: c.pos }} loading="lazy" />
            </div>
          </motion.div>
        ) : (
          <p className="mt-auto self-start whitespace-nowrap pl-2.5 text-[18px] font-semibold tracking-[-0.01em] [writing-mode:vertical-rl] rotate-180">{c.title}</p>
        )}
      </div>
    </motion.li>
  )
}

export default function Modules() {
  const [active, setActive] = useState(0)
  return (
    <section id="modules" aria-labelledby="modules-title" className="py-24 md:py-32">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-end gap-6 px-5 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow text-grey">In one place</p>
          <h2 id="modules-title" className="mt-3 max-w-[20ch] text-[36px] font-semibold leading-[1.03] tracking-[-0.035em] md:text-[52px]">
            The work, the office and the people. Together.
          </h2>
        </div>
        <p className="max-w-[42ch] text-[17px] leading-relaxed text-grey lg:justify-self-end">
          Seven parts of the working day that usually live in seven different tools. Select a card to see it in Flink.
        </p>
      </div>

      {/* Desktop: cards widen on hover or focus. */}
      <ul className="mx-auto mt-12 hidden h-[520px] max-w-[1320px] gap-3 px-8 lg:flex">
        {CARDS.map((c, i) => <Card key={c.title} c={c} on={i === active} onActivate={() => setActive(i)} />)}
      </ul>

      {/* Phones and tablets: swipe sideways. */}
      <ul className="mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:hidden" aria-label="Parts of Flink">
        {CARDS.map(({ Icon, ...c }) => (
          <li key={c.title} className="flex w-[82vw] max-w-[380px] shrink-0 snap-center flex-col rounded-[26px] bg-ink p-6 text-cloud" style={{ backgroundImage: 'radial-gradient(120% 50% at 0% 0%, rgba(182,221,74,0.16) 0%, rgba(182,221,74,0) 60%)' }}>
            <span className="grid size-11 place-items-center rounded-2xl bg-lime text-ink"><Icon size={21} weight="bold" /></span>
            <p className="mt-5 text-[24px] font-semibold tracking-[-0.02em]">{c.title}</p>
            <p className="mt-2 text-[16px] leading-relaxed text-cloud/75">{c.text}</p>
            <div className="mt-5 aspect-[4/3] overflow-hidden rounded-[16px] bg-cloud">
              <img src={c.img} alt="" className="size-full object-cover" style={{ objectPosition: c.pos }} loading="lazy" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
