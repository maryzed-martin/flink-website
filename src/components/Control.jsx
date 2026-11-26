import { memo, useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { KeyIcon, ListChecksIcon, BuildingsIcon, CheckIcon, PlugsIcon } from '../icons.js'
import { INTEGRATIONS } from '../integrations.js'

const REQUEST_STEPS = [
  { who: 'AV', name: 'Request submitted', line: 'Ana Vuković requests leave, 19 to 23 October', note: '9 days remaining' },
  { who: 'MP', name: 'Routed to the approver', line: 'Marko Petrović, her team lead, receives it', note: 'Routed by role' },
  { who: 'MP', name: 'Approved', line: 'One click, no extra steps', note: 'Declining requires a reason', decision: true },
  { who: 'AV', name: 'Calendar updated', line: 'Ana is notified and the team calendar updates', note: 'No follow-up needed', done: true },
]

const RequestFlow = memo(function RequestFlow() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? REQUEST_STEPS.length : 1)
  useEffect(() => {
    if (reduce) return
    // Reveal one step at a time, hold the finished path, then start again.
    const n = REQUEST_STEPS.length
    const t = setInterval(() => setStep((s) => (s >= n + 2 ? 1 : s + 1)), 1300)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <ol className="mt-8 space-y-2.5">
      {REQUEST_STEPS.map((s, i) => {
        const shown = i < step
        return (
          <motion.li
            key={s.name}
            animate={{ opacity: shown ? 1 : 0.25, x: shown ? 0 : 8 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 ${s.decision && shown ? 'bg-lime text-ink' : 'bg-ink-3/70'}`}
          >
            <span className={`grid size-10 shrink-0 place-items-center rounded-full text-[13px] font-semibold ${s.decision && shown ? 'bg-ink text-lime' : s.done ? 'bg-lime text-ink' : 'bg-plum text-cloud'}`}>
              {s.done || s.decision ? <CheckIcon size={16} weight="bold" /> : s.who}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-semibold">{s.name}</span>
              <span className={`block text-[14.5px] ${s.decision && shown ? 'text-ink/75' : 'text-cloud/70'}`}>{s.line}</span>
            </span>
            <span className={`hidden text-right text-[14px] sm:block ${s.decision && shown ? 'text-ink/75' : 'text-cloud/55'}`}>{s.note}</span>
          </motion.li>
        )
      })}
    </ol>
  )
})

const MATRIX_ROLES = ['Admin', 'CEO', 'Legal', 'Team lead', 'Employee']
const MATRIX = [
  ['View contracts', [1, 1, 1, 0, 0]],
  ['Approve leave', [1, 1, 1, 2, 0]],
  ['Approve purchases', [1, 1, 0, 0, 0]],
  ['Manage rooms', [1, 0, 0, 0, 0]],
  ['Book rooms', [1, 1, 1, 1, 1]],
]

const POINTS = [
  { Icon: ListChecksIcon, title: 'Activity log', text: 'A complete record of who changed what and when, across people, roles, contracts and settings.' },
  { Icon: BuildingsIcon, title: 'Multiple companies', text: 'Run a group of companies in one workspace. Each team belongs to a company, and access follows that structure.' },
  { Icon: KeyIcon, title: 'Contracts and HR records', text: 'Contracts, onboarding and offboarding in one place, visible only to the roles that need them.' },
]

export default function Control() {
  return (
    <section id="control" className="mx-auto max-w-[1320px] px-5 py-28 md:px-8 md:py-36" aria-labelledby="control-title">
      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="eyebrow text-grey">Under the hood</p>
          <h2 id="control-title" className="mt-3 max-w-[18ch] text-[36px] font-semibold leading-[1.03] tracking-[-0.035em] md:text-[52px]">
            Friendly on the surface. Rigorous underneath.
          </h2>
        </div>
        <p className="max-w-[44ch] text-[17px] leading-relaxed text-grey lg:justify-self-end">
          Approvals, permissions and records follow clear rules, so the people who run the company spend less time following up and checking.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="on-dark rounded-[30px] bg-ink p-7 text-cloud md:p-9">
          <p className="text-[24px] font-semibold tracking-[-0.02em]">One approval flow for every request</p>
          <p className="mt-2 max-w-[52ch] text-[16px] leading-relaxed text-cloud/70">Leave, purchases and bookings of the director’s office follow the same path. Each request reaches the right approver, and every decline comes with a reason.</p>
          <RequestFlow />
        </div>

        <div className="rounded-[30px] bg-white p-7 shadow-soft md:p-9">
          <p className="text-[24px] font-semibold tracking-[-0.02em]">Roles and permissions</p>
          <p className="mt-2 text-[16px] leading-relaxed text-grey">Six roles out of the box. Adjust any permission in one matrix and it applies across Flink.</p>
          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr>
                  <th scope="col" className="pb-3 text-[13px] font-semibold text-grey">Permission</th>
                  {MATRIX_ROLES.map((r) => <th key={r} scope="col" className="px-1 pb-3 text-center text-[13px] font-semibold text-grey">{r}</th>)}
                </tr>
              </thead>
              <tbody>
                {MATRIX.map(([label, vals], ri) => (
                  <tr key={label} className="border-t border-ink/8">
                    <th scope="row" className="py-3 pr-2 text-[14.5px] font-medium">{label}</th>
                    {vals.map((v, ci) => (
                      <td key={ci} className="px-1 py-3 text-center">
                        <motion.span
                          initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                          transition={{ delay: (ri * 5 + ci) * 0.025, duration: 0.25 }}
                          className={`mx-auto grid size-6 place-items-center rounded-full ${v === 1 ? 'bg-ink text-lime' : v === 2 ? 'bg-lime text-ink' : 'bg-cloud text-ink/25'}`}
                          aria-label={v === 1 ? 'Allowed' : v === 2 ? 'Own team only' : 'Not allowed'}
                        >
                          {v ? <CheckIcon size={12} weight="bold" /> : <span className="h-[2px] w-2 rounded-full bg-current" />}
                        </motion.span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[14px] text-grey"><span className="grid size-5 place-items-center rounded-full bg-lime text-ink"><CheckIcon size={10} weight="bold" /></span>Own team only</p>
        </div>
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
        {POINTS.map(({ Icon, title, text }) => (
          <li key={title} className="lime-wash rounded-[28px] bg-white p-7 shadow-soft">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/85 text-ink"><Icon size={22} weight="bold" /></span>
            <p className="mt-6 text-[20px] font-semibold tracking-[-0.02em]">{title}</p>
            <p className="mt-2 text-[15.5px] leading-relaxed text-grey">{text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-col gap-6 rounded-[28px] bg-white p-7 shadow-soft">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-lime text-ink"><PlugsIcon size={22} weight="bold" /></span>
          <div>
            <p className="text-[20px] font-semibold tracking-[-0.02em]">Works with the tools you already use</p>
            <p className="text-[15px] text-grey">Integrations coming soon, starting with these.</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2 sm:pl-16">
          {INTEGRATIONS.map((x) => (
            <li key={x.name} className="inline-flex items-center gap-2 rounded-full bg-cloud py-1.5 pl-1.5 pr-4 text-[14.5px] font-semibold" translate="no">
              <span className="grid size-7 place-items-center rounded-full text-[12px] font-bold text-white" style={{ background: x.tone }} aria-hidden="true">{x.mark}</span>
              {x.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
