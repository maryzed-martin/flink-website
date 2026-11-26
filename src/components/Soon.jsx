import PixelSprite from './PixelSprite.jsx'
import { BLOB } from '../game/sprites.js'
import { SOON } from '../sitemap.js'

/** Placeholder for pages that are in the menu but not written yet, so no link is a dead end. */
export default function Soon({ slug }) {
  return (
    <section className="mx-auto flex min-h-[80dvh] max-w-[1240px] flex-col justify-center px-5 pt-36 pb-24 md:px-8">
      <div className="w-20"><PixelSprite sprite={BLOB} className="w-full" /></div>
      <p className="mt-8 eyebrow text-grey">Coming soon</p>
      <h1 className="mt-3 max-w-[16ch] text-[44px] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[64px]">{SOON[slug]}</h1>
      <p className="mt-5 max-w-[46ch] text-[18px] leading-relaxed text-grey">
        {slug === 'sign-in' ? 'Flink is opening to new companies soon. Book a demo and we’ll set up your workspace.' : 'We’re still writing this page. In the meantime, the quickest way to an answer is to ask us.'}
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href="#contact" className="press rounded-full bg-ink px-6 py-3 text-[16px] font-semibold text-cloud">Book a demo</a>
        <a href="#top" className="press rounded-full bg-white px-6 py-3 text-[16px] font-semibold shadow-soft">Back to the home page</a>
      </div>
    </section>
  )
}
