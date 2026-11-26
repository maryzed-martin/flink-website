import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react'
import Logo from './Logo.jsx'
import PixelSprite from './PixelSprite.jsx'
import { BLOB } from '../game/sprites.js'
import { CaretDownIcon, ListIcon, XIcon } from '../icons.js'
import { NAV } from '../sitemap.js'

const MENUS = NAV

function MenuItem({ item, onPick }) {
  const { Icon } = item
  return (
    <li>
      <a href={item.href} onClick={onPick} className="group flex items-start gap-3 rounded-2xl p-3 transition-colors duration-150 hover:bg-cloud focus-visible:bg-cloud">
        {Icon && (
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cloud text-ink transition-colors duration-150 group-hover:bg-lime">
            <Icon size={19} weight="bold" />
          </span>
        )}
        <span>
          <span className="block text-[16px] font-semibold text-ink">{item.title}</span>
          <span className="block text-[14.5px] leading-snug text-grey">{item.text}</span>
        </span>
      </a>
    </li>
  )
}

function Panel({ menu, onPick }) {
  if (menu.small) {
    return (
      <ul className="w-[300px] p-2">
        {menu.columns[0].items.map((it) => <MenuItem key={it.title} item={it} onPick={onPick} />)}
      </ul>
    )
  }
  return (
    <div className="grid grid-cols-[1fr_300px] gap-2 p-3">
      <div className={`grid gap-4 p-2 ${menu.columns.length > 1 ? (menu.columns[1].items.length > 5 ? 'grid-cols-[1fr_1.6fr]' : 'grid-cols-2') : 'grid-cols-1'}`}>
        {menu.columns.map((col) => (
          <div key={col.title}>
            <p className="px-3 pb-1 eyebrow text-grey">{col.title}</p>
            <ul className={`grid ${col.items.length > 5 ? 'grid-cols-2' : 'grid-cols-1'} gap-x-2`}>
              {col.items.map((it) => <MenuItem key={it.title} item={it} onPick={onPick} />)}
            </ul>
          </div>
        ))}
      </div>
      {menu.feature && (
        <a href={menu.feature.href} onClick={onPick} className="group relative flex flex-col overflow-hidden rounded-[22px] bg-ink p-6 text-cloud">
          <span className="eyebrow text-lime">{menu.feature.kicker}</span>
          <span className="mt-3 text-[20px] font-semibold leading-tight tracking-[-0.02em]">{menu.feature.title}</span>
          <span className="mt-2 text-[15px] text-cloud/70">{menu.feature.text}</span>
          <span className="mt-auto flex items-end justify-between pt-10">
            <span className="rounded-full bg-lime px-4 py-2 text-[14.5px] font-semibold text-ink transition-transform duration-200 group-active:scale-[0.97]">{menu.feature.cta}</span>
            <span className="w-14 transition-transform duration-300 group-hover:-translate-y-1"><PixelSprite sprite={BLOB} className="w-full" /></span>
          </span>
        </a>
      )}
    </div>
  )
}

export default function Nav({ page }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(null)
  const [mobile, setMobile] = useState(false)
  const [mobileSection, setMobileSection] = useState(null)
  const closeTimer = useRef(null)
  const navRef = useRef(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    const nextHidden = y > prev && y > 400 && !open
    if (nextHidden !== hidden) setHidden(nextHidden)
    const nextScrolled = y > 24
    if (nextScrolled !== scrolled) setScrolled(nextScrolled)
  })

  useEffect(() => {
    if (!open && !mobile) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(null); setMobile(false) } }
    const onDown = (e) => { if (navRef.current && !navRef.current.contains(e.target)) setOpen(null) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown) }
  }, [open, mobile])

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [mobile])

  const hoverOpenedAt = useRef(0)
  const enter = (id) => { clearTimeout(closeTimer.current); if (open !== id) hoverOpenedAt.current = Date.now(); setOpen(id) }
  // A click right after hover opened the menu should keep it open, not toggle it shut.
  const toggle = (id) => setOpen((v) => (v === id && Date.now() - hoverOpenedAt.current > 400 ? null : id))
  const leave = () => { closeTimer.current = setTimeout(() => setOpen(null), 160) }
  const pick = () => { setOpen(null); setMobile(false) }
  const menu = MENUS.find((m) => m.id === open)
  const solid = scrolled || open || page !== 'home'
  const contactHref = page === 'pricing' ? '#pricing-contact' : '#contact'

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4"
      animate={{ y: hidden ? -96 : 0 }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
    >
      <div ref={navRef} className="relative w-full max-w-[1240px]" onPointerLeave={leave} onPointerEnter={() => clearTimeout(closeTimer.current)}>
        <nav aria-label="Main"
          className={`flex w-full items-center justify-between gap-4 rounded-full py-2 pl-5 pr-2 transition-[background-color,box-shadow] duration-300 ${solid ? 'bg-white/80 shadow-soft backdrop-blur-xl' : 'bg-transparent'}`}>
          <a href="#top" onClick={pick} className="press shrink-0" aria-label="Flink, home">
            <Logo className="h-7 w-auto" />
          </a>
          <ul className="hidden items-center gap-1 lg:flex">
            {MENUS.map((m) => (
              <li key={m.id} onPointerEnter={(e) => e.pointerType === 'mouse' && enter(m.id)}>
                <button
                  type="button"
                  aria-expanded={open === m.id}
                  aria-controls="mega-panel"
                  onClick={() => toggle(m.id)}
                  className={`press inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] ${open === m.id ? 'bg-ink/5 text-ink' : 'text-ink/80 hover:text-ink'}`}
                >
                  {m.label}
                  <CaretDownIcon size={12} weight="bold" className={`transition-transform duration-200 ${open === m.id ? 'rotate-180' : ''}`} />
                </button>
              </li>
            ))}
            <li onPointerEnter={() => setOpen(null)}>
              <a href="#pricing" onClick={pick} aria-current={page === 'pricing' ? 'page' : undefined}
                className={`press rounded-full px-4 py-2 text-[15px] ${page === 'pricing' ? 'bg-ink text-cloud' : 'text-ink/80 hover:text-ink'}`}>Pricing</a>
            </li>
          </ul>
          <div className="flex items-center gap-2">
            <a href="#sign-in" onClick={pick} className="press hidden rounded-full px-4 py-2.5 text-[15px] font-semibold text-ink/80 hover:bg-ink/5 hover:text-ink md:inline-flex">
              Sign in
            </a>
            <a href={contactHref} onClick={pick} className="press hidden items-center gap-2 rounded-full bg-ink py-2.5 pl-5 pr-2.5 text-[15px] font-semibold text-cloud sm:inline-flex">
              Book a demo
              <span className="grid size-7 place-items-center rounded-full bg-lime text-ink" aria-hidden="true">
                <svg viewBox="0 0 16 16" className="size-3.5"><path d="M4 12L12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </a>
            <button type="button" onClick={() => setMobile(true)} className="press grid size-11 place-items-center rounded-full bg-ink text-cloud lg:hidden" aria-label="Open menu" aria-expanded={mobile}>
              <ListIcon size={20} weight="bold" />
            </button>
          </div>
        </nav>

        {/* Desktop mega panel: one surface, content swaps as you move across the menu. */}
        <AnimatePresence>
          {menu && (
            <motion.div
              id="mega-panel"
              key="panel"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.99, transition: { duration: 0.12 } }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              style={{ transformOrigin: 'top center' }}
              className={`absolute top-[calc(100%+10px)] hidden overflow-hidden rounded-[28px] bg-white shadow-float ring-1 ring-ink/5 lg:block ${menu.small ? 'left-[38%]' : menu.columns.length === 1 ? 'left-[calc(50%-390px)] w-[780px]' : 'inset-x-0'}`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={menu.id} initial={{ opacity: 0, filter: 'blur(3px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
                  <Panel menu={menu} onPick={pick} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobile && (
          <motion.div className="fixed inset-0 z-[70] flex flex-col bg-cloud lg:hidden" role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}>
            <div className="flex items-center justify-between px-5 pt-5">
              <Logo className="h-7 w-auto" />
              <button onClick={() => setMobile(false)} className="press grid size-11 place-items-center rounded-full bg-white" aria-label="Close menu" autoFocus><XIcon size={20} weight="bold" /></button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 pt-6 pb-10">
              {MENUS.map((m) => {
                const on = mobileSection === m.id
                return (
                  <div key={m.id} className="border-b border-ink/10">
                    <button onClick={() => setMobileSection(on ? null : m.id)} aria-expanded={on}
                      className="flex w-full items-center justify-between py-4 text-[22px] font-semibold tracking-[-0.02em]">
                      {m.label}
                      <CaretDownIcon size={18} weight="bold" className={`transition-transform duration-200 ${on ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }} className="overflow-hidden pb-3">
                          {m.columns.flatMap((c) => c.items).map((it) => <MenuItem key={it.title} item={it} onPick={pick} />)}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
              <a href="#pricing" onClick={pick} className="block border-b border-ink/10 py-4 text-[22px] font-semibold tracking-[-0.02em]">Pricing</a>
              <div className="mt-8 grid grid-cols-2 gap-3">
                <a href="#sign-in" onClick={pick} className="press flex items-center justify-center rounded-full bg-white py-4 text-[17px] font-semibold text-ink">Sign in</a>
                <a href={contactHref} onClick={pick} className="press flex items-center justify-center rounded-full bg-ink py-4 text-[17px] font-semibold text-cloud">Book a demo</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
