import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { useRoute } from './route.js'
import Intro from './components/Intro.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Story from './components/Story.jsx'
import DayScroll from './components/DayScroll.jsx'
import Roles from './components/Roles.jsx'
import Modules from './components/Modules.jsx'
import FunZone from './components/FunZone.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Pricing from './components/Pricing.jsx'
import Control from './components/Control.jsx'
import Soon from './components/Soon.jsx'

function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Story />
      <DayScroll />
      <Roles />
      <Modules />
      <Control />
      <FunZone />
      <Contact />
    </>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  const { page, hash, slug } = useRoute()

  // Changing page starts at the top, unless the link points at the contact form on the pricing page.
  useLayoutEffect(() => {
    if (page === 'soon') { window.scrollTo({ top: 0, behavior: 'instant' }); return }
    if (page !== 'pricing') return
    if (hash === '#pricing-contact') document.getElementById('contact')?.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page, hash])

  // Section links (#day, #contact...) still work when you arrive from the pricing page.
  const prevPage = useRef(page)
  useLayoutEffect(() => {
    const cameFromPricing = prevPage.current !== 'home'
    prevPage.current = page
    if (page !== 'home' || !cameFromPricing) return
    const id = hash.length > 1 ? hash.slice(1) : null
    const el = id && document.getElementById(id)
    // Jump straight there; smooth scrolling across a page that just changed lands in the wrong place.
    const root = document.documentElement
    root.style.scrollBehavior = 'auto'
    window.scrollTo(0, el ? el.getBoundingClientRect().top + window.scrollY : 0)
    requestAnimationFrame(() => { root.style.scrollBehavior = '' })
  }, [page, hash])

  useEffect(() => {
    document.title = page === 'pricing' ? 'Pricing · Flink' : page === 'soon' ? 'Coming soon · Flink' : 'Flink · Built for our own office. Ready for yours.'
  }, [page])

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cloud">Skip to content</a>
        <Intro onDone={done} />
        <Nav page={page} />
        <main id="main">
          {page === 'pricing' ? (
            <>
              <Pricing />
              <Contact />
            </>
          ) : page === 'soon' ? (
            <Soon slug={slug} />
          ) : (
            <Home ready={ready} />
          )}
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
