import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Arrow from './Arrow.jsx'

const SIZES = ['20 to 50 people', '51 to 100 people', '101 to 200 people', 'More than 200']

function Field({ id, label, error, children, hint }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold text-ink">{label}</label>
      {children}
      {hint && !error && <p className="text-[14px] text-ink/70">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="text-[14px] font-semibold text-rasp">{error}</p>}
    </div>
  )
}

const input = 'w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-[16px] text-ink ring-1 ring-ink/10 outline-none transition-shadow placeholder:text-grey/70 focus:ring-2 focus:ring-ink'

export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', company: '', size: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!v.name.trim()) err.name = 'Add your name so we know who to write to.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) err.email = 'That email doesn’t look complete. Check for the @ and the domain.'
    if (!v.company.trim()) err.company = 'Add the company name.'
    if (!v.size) err.size = 'Pick a team size.'
    setErrors(err)
    const first = Object.keys(err)[0]
    if (first) document.getElementById(first)?.focus()
    if (!first) setSent(true) // TODO: connect to the team's inbox or CRM before launch.
  }

  return (
    <section id="contact" className="bg-lime" style={{ '--bg': '#B6DD4A' }} aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow text-ink">Talk to us</p>
          <h2 id="contact-title" className="mt-3 max-w-[13ch] text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] md:text-[60px]">
            See Flink with your own team.
          </h2>
          <p className="mt-6 max-w-[42ch] text-[19px] leading-relaxed text-ink/80">
            We’ll walk you through a typical day in Flink, configured for your roles. It takes about 30 minutes, and you’re welcome to bring the people who will use it.
          </p>
        </div>

        <div className="rounded-[30px] bg-cloud p-6 md:p-9">
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[380px] flex-col justify-center" role="status">
                <p className="eyebrow text-grey">Got it</p>
                <p className="mt-3 text-[32px] font-semibold leading-tight tracking-[-0.03em]">Thanks, {v.name.split(' ')[0]}.</p>
                <p className="mt-3 max-w-[40ch] text-[17px] leading-relaxed text-grey">We’ll write to {v.email} to find a time that suits {v.company}.</p>
                <button onClick={() => { setSent(false); setV({ name: '', email: '', company: '', size: '' }) }} className="press mt-8 w-fit rounded-full bg-white px-6 py-3 text-[15px] font-semibold ring-1 ring-ink/10">Send another</button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field id="name" label="Your name" error={errors.name}>
                  <input id="name" name="name" placeholder="Ana Nikolić" className={input} value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} />
                </Field>
                <Field id="email" label="Work email" error={errors.email}>
                  <input id="email" name="email" type="email" inputMode="email" spellCheck={false} placeholder="name@company.com" className={input} value={v.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} />
                </Field>
                <Field id="company" label="Company" error={errors.company}>
                  <input id="company" name="company" placeholder="Your company…" className={input} value={v.company} onChange={set('company')} autoComplete="organization" aria-invalid={!!errors.company} aria-describedby={errors.company ? 'company-err' : undefined} />
                </Field>
                <Field id="size" label="Team size" error={errors.size}>
                  <select id="size" className={`${input} appearance-none`} value={v.size} onChange={set('size')} aria-invalid={!!errors.size} aria-describedby={errors.size ? 'size-err' : undefined}>
                    <option value="">Choose one</option>
                    {SIZES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <div className="md:col-span-2">
                  <button type="submit" className="press group mt-2 inline-flex w-full items-center justify-between rounded-full bg-ink py-3 pl-7 pr-3 text-[17px] font-semibold text-cloud md:w-auto md:gap-10">
                    Book a demo
                    <span className="grid size-10 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:rotate-45"><Arrow /></span>
                  </button>
                  <p className="mt-4 text-[14.5px] text-grey">We’ll only use these details to reply to you.</p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
