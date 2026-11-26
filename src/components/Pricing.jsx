import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Arrow from './Arrow.jsx'
import PixelSprite from './PixelSprite.jsx'
import { BLOB } from '../game/sprites.js'
import { CheckIcon, MinusIcon, PlusIcon } from '../icons.js'
import { INTEGRATIONS } from '../integrations.js'
import { CURRENCY, MIN_PAID_SEATS, YEARLY_SAVING, PLANS, ENTERPRISE, ADDONS, COMPARE, FAQ } from '../pricing-data.js'

const money = (n) => `${CURRENCY}${n.toLocaleString('de-DE')}`

function PlanCard({ plan }) {
  const per = plan.price.yearly
  const free = per === 0
  const dark = plan.recommended
  return (
    <div className={`relative flex flex-col rounded-[28px] p-7 ${dark ? 'on-dark bg-ink text-cloud shadow-float' : 'bg-white text-ink shadow-soft'}`}>
      {dark && <span className="absolute -top-3 left-7 rounded-full bg-lime px-3 py-1 text-[14px] font-semibold text-ink">Best for most offices</span>}
      <p className="text-[22px] font-semibold tracking-[-0.02em]">{plan.name}</p>
      <p className={`mt-1 h-[42px] text-[15px] leading-[1.4] ${dark ? 'text-cloud/70' : 'text-grey'}`}>{plan.tag}</p>
      <p className="mt-6 flex h-[48px] items-end gap-1.5">
        <span className="text-[44px] font-semibold leading-none tracking-[-0.04em] tabular-nums">{money(per)}</span>
        <span className={`whitespace-nowrap pb-1 text-[14px] leading-none ${dark ? 'text-cloud/70' : 'text-grey'}`}>{free ? 'forever' : 'per user / month'}</span>
      </p>
      <p className={`mt-4 h-[42px] text-[14.5px] leading-[1.4] ${dark ? 'text-cloud/70' : 'text-grey'}`}>
        {free ? <>Up to 2 users.<br />No credit card required.</> : <>Billed annually.<br />{money(plan.price.monthly)} when billed monthly.</>}
      </p>
      <a href="#pricing-contact" className={`press mt-6 flex items-center justify-center rounded-full py-3 text-[16px] font-semibold ${dark ? 'bg-lime text-ink' : free ? 'bg-cloud text-ink' : 'bg-ink text-cloud'}`}>{plan.cta}</a>
      <div className={`mt-7 border-t pt-6 ${dark ? 'border-cloud/10' : 'border-ink/10'}`}>
        <p className="text-[14.5px] font-semibold">{plan.lead}</p>
        <ul className="mt-3 space-y-2.5">
          {plan.features.map((f) => (
            <li key={f} className={`flex gap-2.5 text-[15px] leading-snug ${dark ? 'text-cloud/85' : 'text-ink/85'}`}>
              <span className={`mt-0.5 grid size-[18px] shrink-0 place-items-center rounded-full ${dark ? 'bg-lime text-ink' : 'bg-ink text-lime'}`}><CheckIcon size={11} weight="bold" /></span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Cell({ v, highlight }) {
  if (v === true) return <span className={`mx-auto grid size-6 place-items-center rounded-full ${highlight ? 'bg-lime text-ink' : 'bg-ink text-lime'}`} aria-label="Included"><CheckIcon size={13} weight="bold" /></span>
  if (v === false) return <span className="mx-auto block w-fit text-ink/25" aria-label="Not included"><MinusIcon size={16} weight="bold" /></span>
  return <span className="text-[15px] font-semibold">{v}</span>
}

function Compare() {
  const names = [...PLANS.map((p) => p.name), ENTERPRISE.name]
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-24 md:px-8" aria-labelledby="compare-title">
      <h2 id="compare-title" className="text-[32px] font-semibold tracking-[-0.03em] md:text-[44px]">Compare the plans</h2>
      <div className="mt-10 overflow-x-auto rounded-[28px] bg-white shadow-soft">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead className="sticky top-0 z-10 bg-white">
            <tr>
              <th className="w-[34%] p-5 text-[14.5px] font-semibold text-grey" scope="col">Feature</th>
              {names.map((n, i) => (
                <th key={n} scope="col" className={`p-5 text-center text-[16px] font-semibold ${i === 2 ? 'bg-lime-soft' : ''}`}>{n}</th>
              ))}
            </tr>
          </thead>
          {COMPARE.map((g) => (
            <tbody key={g.group}>
              <tr><th colSpan={6} scope="colgroup" className="bg-cloud/60 px-5 py-3 eyebrow text-grey">{g.group}</th></tr>
              {g.rows.map(([label, vals]) => (
                <tr key={label} className="border-t border-ink/5">
                  <th scope="row" className="px-5 py-3.5 text-[15px] font-medium">{label}</th>
                  {vals.map((v, i) => <td key={i} className={`px-3 py-3.5 text-center ${i === 2 ? 'bg-lime-soft/60' : ''}`}><Cell v={v} highlight={i === 2} /></td>)}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-5 pb-28 md:px-8 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title" className="text-[32px] font-semibold leading-tight tracking-[-0.03em] md:text-[44px]">Questions about pricing</h2>
        <p className="mt-4 max-w-[36ch] text-[17px] leading-relaxed text-grey">Something we didn’t answer? <a href="#pricing-contact" className="font-semibold text-ink underline decoration-lime decoration-[3px] underline-offset-4">Ask us directly</a>.</p>
      </div>
      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        {FAQ.map(([q, a], i) => {
          const on = open === i
          return (
            <li key={q}>
              <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-6 py-5 text-left text-[19px] font-semibold tracking-[-0.01em]">
                {q}
                <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-200 ${on ? 'rotate-45 bg-lime' : 'bg-white'}`}><PlusIcon size={14} weight="bold" /></span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} className="overflow-hidden">
                    <p className="max-w-[60ch] pb-5 text-[16px] leading-relaxed text-grey">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default function Pricing() {
  return (
    <>
      <section className="mx-auto max-w-[1240px] px-5 pt-36 pb-14 md:px-8 lg:pt-40">
        <div>
          <p className="eyebrow text-grey">Pricing</p>
          <h1 className="mt-3 max-w-[20ch] text-[44px] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[64px]">
            Start free. Pay when the office moves in.
          </h1>
          <p className="mt-6 max-w-[46ch] text-[19px] leading-relaxed text-grey">
            Free for two people and two boards, for as long as you like. When the rest of the team joins, pick the plan that fits how your office works.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {['Prices per user, per month', 'VAT excluded', `Save ${YEARLY_SAVING} with annual billing`, `Paid plans from ${MIN_PAID_SEATS} users`].map((t) => (
            <span key={t} className="rounded-full bg-white px-4 py-2 text-[15px] font-semibold shadow-soft">{t}</span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 md:px-8" aria-label="Plans">
        <div className="grid grid-cols-1 gap-5 pt-4 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p) => <PlanCard key={p.id} plan={p} />)}
        </div>

        <div className="mt-5 grid grid-cols-1 items-center gap-6 rounded-[28px] bg-white p-7 shadow-soft md:grid-cols-[0.9fr_1.5fr_auto] md:p-8">
          <div>
            <p className="text-[22px] font-semibold tracking-[-0.02em]">{ENTERPRISE.name}</p>
            <p className="mt-1 text-[15px] text-grey">{ENTERPRISE.tag}. Priced for your group.</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {ENTERPRISE.features.map((f) => <li key={f} className="rounded-full bg-cloud px-3.5 py-2 text-[14.5px] font-semibold">{f}</li>)}
          </ul>
          <a href="#pricing-contact" className="press group inline-flex items-center gap-3 justify-self-start rounded-full bg-ink py-2.5 pl-6 pr-2.5 text-[16px] font-semibold text-cloud md:justify-self-end">
            {ENTERPRISE.cta}
            <span className="grid size-8 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8" aria-labelledby="int-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-grey">Integrations</p>
            <h2 id="int-title" className="mt-3 text-[32px] font-semibold tracking-[-0.03em] md:text-[44px]">Connects to the tools you use</h2>
          </div>
          <p className="max-w-[40ch] text-[16px] leading-relaxed text-grey">Included in Standard and above. Tell us which one you need first.</p>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INTEGRATIONS.map((x) => (
            <li key={x.name} className="flex flex-col rounded-[24px] bg-white p-6 shadow-soft">
              <span className="grid size-11 place-items-center rounded-2xl text-[17px] font-bold text-white" style={{ background: x.tone }} aria-hidden="true">{x.mark}</span>
              <p className="mt-5 text-[18px] font-semibold tracking-[-0.01em]" translate="no">{x.name}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-grey">{x.text}</p>
              <span className="mt-auto w-fit rounded-full bg-cloud px-3 py-1 pt-1 text-[13px] font-semibold text-ink/70 [margin-top:1.25rem]">Coming soon</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8" aria-labelledby="addons-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-grey">Roadmap</p>
            <h2 id="addons-title" className="mt-3 text-[32px] font-semibold tracking-[-0.03em] md:text-[44px]">Planned add-ons</h2>
          </div>
          <a href="#pricing-contact" className="press rounded-full bg-white px-5 py-2.5 text-[15px] font-semibold shadow-soft">Tell us what you need</a>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ADDONS.map(({ Icon, ...a }, i) => (
            <li key={a.title} className={`flex flex-col rounded-[28px] p-7 ${i === 0 ? 'on-dark bg-ink text-cloud' : 'lime-wash bg-white shadow-soft'}`}>
              <div className="flex items-start justify-between gap-4">
                <span className={`grid size-12 place-items-center rounded-2xl ${i === 0 ? 'bg-lime text-ink' : 'bg-white/85 text-ink'}`}><Icon size={22} weight="bold" /></span>
                <span className={`rounded-full px-3 py-1 text-[13px] font-semibold ${i === 0 ? 'bg-cloud/10 text-cloud/80' : 'bg-white/85 text-ink/70'}`}>{a.tag}</span>
              </div>
              <p className="mt-6 text-[20px] font-semibold tracking-[-0.02em]">{a.title}</p>
              <p className={`mt-2 text-[15.5px] leading-relaxed ${i === 0 ? 'text-cloud/70' : 'text-grey'}`}>{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Compare />
      <Faq />

      <section className="on-dark bg-ink text-cloud">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 px-5 py-20 md:grid-cols-[auto_1fr_auto] md:px-8">
          <div className="w-20"><PixelSprite sprite={BLOB} className="w-full" /></div>
          <div>
            <p className="text-[28px] font-semibold leading-tight tracking-[-0.03em] md:text-[36px]">Not sure which plan fits?</p>
            <p className="mt-2 text-[17px] text-cloud/70">Tell us how your office works and we’ll suggest one. No sales script.</p>
          </div>
          <a href="#pricing-contact" className="press rounded-full bg-lime px-7 py-3.5 text-[16px] font-semibold text-ink">Talk to us</a>
        </div>
      </section>
    </>
  )
}
