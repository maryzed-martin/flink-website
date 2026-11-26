import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import dashEmployee from '../assets/img/dash-employee.webp'
import dashCustomize from '../assets/img/dash-customize.webp'
import dashTeam from '../assets/img/dash-teamlead.webp'
import dashLegal from '../assets/img/dash-legal.webp'
import dashCeo from '../assets/img/dash-ceo.webp'

const ROLES = [
  {
    id: 'employee', label: 'Employee', person: 'Marija, product designer', img: dashEmployee,
    lead: 'Her own day comes first.',
    points: ['Today’s meetings and rooms', 'Tasks from every project', 'Files shared with her', 'The game of the week'],
  },
  {
    id: 'lead', label: 'Team lead', person: 'Marko, leads development', img: dashTeam,
    lead: 'His team, before anything else.',
    points: ['Leave and overtime waiting for him', 'Who is overloaded this week', 'Who is away and when', 'Tasks that are running late'],
  },
  {
    id: 'legal', label: 'Legal and HR', person: 'Milica, runs HR and contracts', img: dashLegal,
    lead: 'People joining, staying and leaving.',
    points: ['Contracts that end in the next 30 days', 'New hires in onboarding', 'Who is leaving and what is left to do', 'Training requests and the budget'],
  },
  {
    id: 'ceo', label: 'CEO', person: 'Filip, runs the company', img: dashCeo,
    lead: 'Only what needs his decision.',
    points: ['Contracts ready for his review', 'Purchases over the limit', 'Requests for the director’s office', 'Projects that are at risk'],
  },
]

export default function Roles() {
  const [role, setRole] = useState('employee')
  const [custom, setCustom] = useState(false)
  const r = ROLES.find((x) => x.id === role)
  const img = role === 'employee' && custom ? dashCustomize : r.img

  return (
    <section id="roles" className="mx-auto max-w-[1320px] px-5 py-28 md:px-8 md:py-36" aria-labelledby="roles-title">
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow text-grey">Roles</p>
          <h2 id="roles-title" className="mt-3 max-w-[22ch] text-[36px] font-semibold leading-[1.03] tracking-[-0.035em] md:text-[52px]">
            Same Flink. A different morning for everyone.
          </h2>
        </div>
        <p className="max-w-[44ch] text-[17px] leading-relaxed text-grey lg:justify-self-end">
          Each role starts with a layout built for its work. Anyone can move cards around or add new ones, and Reset brings the role’s layout back.
        </p>
      </div>

      <div role="tablist" aria-label="Choose a role" className="mt-12 inline-flex flex-wrap gap-1 rounded-full bg-white p-1.5 shadow-soft">
        {ROLES.map((x) => {
          const on = x.id === role
          return (
            <button
              key={x.id}
              role="tab"
              aria-selected={on}
              onClick={() => { setRole(x.id); if (x.id !== 'employee') setCustom(false) }}
              className={`press relative rounded-full px-5 py-2.5 text-[15px] font-semibold ${on ? 'text-cloud' : 'text-ink/70 hover:text-ink'}`}
            >
              {on && <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }} />}
              <span className="relative">{x.label}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_0.55fr]">
        <div className="relative aspect-[1688/1240] overflow-hidden rounded-[30px] bg-white p-1.5 shadow-float ring-1 ring-ink/5">
          <div className="relative size-full overflow-hidden rounded-[24px] bg-cloud">
            <AnimatePresence initial={false}>
              <motion.img
                key={img}
                src={img}
                alt={`${r.label} dashboard in Flink${custom ? ' in customize mode' : ''}.`}
                className="absolute inset-0 size-full object-cover object-top"
                initial={{ opacity: 0, filter: 'blur(8px)', y: 16 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: 'blur(8px)' }}
                transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
              />
            </AnimatePresence>
          </div>
        </div>

        <div className="relative flex flex-col justify-between rounded-[30px] bg-ink p-8 text-cloud on-dark" style={{ '--notch-bg': 'var(--bg)' }}>
          <AnimatePresence mode="wait">
            <motion.div key={role} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              <p className="eyebrow text-lime">{r.person}</p>
              <p className="mt-4 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em]">{r.lead}</p>
              <ul className="mt-7 divide-y divide-cloud/10 border-y border-cloud/10">
                {r.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 py-3 text-[16px] text-cloud/85">
                    <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />{p}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8">
            {role === 'employee' ? (
              <button onClick={() => setCustom((v) => !v)} aria-pressed={custom}
                className="press inline-flex w-full items-center justify-between rounded-full bg-lime py-3 pl-6 pr-3 text-[16px] font-semibold text-ink">
                {custom ? 'Back to her saved layout' : 'Customize her dashboard'}
                <span className="grid size-8 place-items-center rounded-full bg-ink text-lime" aria-hidden="true">
                  <svg viewBox="0 0 16 16" className="size-4"><path d="M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z" fill="currentColor" /></svg>
                </span>
              </button>
            ) : (
              <p className="text-[15px] leading-relaxed text-cloud/60">Admin and View only get their own starting layouts too.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
