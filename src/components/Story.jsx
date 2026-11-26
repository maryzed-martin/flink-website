import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Asterisk } from './Logo.jsx'

const BEFORE = [
  'Tasks lived in one tool.',
  'Meetings and rooms in another.',
  'Leave requests went by email.',
  'Contracts sat in spreadsheets.',
  'Files were somewhere on a drive.',
]

function Line({ text, progress, i, n }) {
  const start = 0.08 + (i / n) * 0.55
  const end = start + 0.55 / n
  // A background stripe instead of a line element, so the strike follows the text across wrapped lines.
  const size = useTransform(progress, [start, end], ['0% 0.085em', '100% 0.085em'])
  const color = useTransform(progress, [start, end], ['#EDEDF2', '#6B6B72'])
  return (
    <li>
      <motion.span
        style={{ color, backgroundSize: size }}
        className="bg-[linear-gradient(#B6DD4A,#B6DD4A)] bg-[position:0_58%] bg-no-repeat"
      >
        {text}
      </motion.span>
    </li>
  )
}

export default function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const finalOpacity = useTransform(scrollYProgress, [0.68, 0.78], [0, 1])
  const finalY = useTransform(scrollYProgress, [0.68, 0.8], [30, 0])
  const spin = useTransform(scrollYProgress, [0.6, 1], [0, 270])

  return (
    <section id="story" ref={ref} className="on-dark relative h-[340vh] bg-ink text-cloud" aria-label="Why we built Flink">
      <div className="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 px-5 py-20 md:px-8 lg:grid-cols-[0.8fr_1.6fr]">
          <div className="lg:pt-3">
            <p className="eyebrow text-lime">Why we built it</p>
            <p className="mt-5 max-w-[34ch] text-[17px] leading-relaxed text-cloud/70">
              We are a group of four companies under one roof. Before Flink, an ordinary working day meant switching between five different tools.
            </p>
            <motion.div style={{ rotate: spin }} className="mt-10 hidden size-24 lg:block">
              <Asterisk className="size-full" />
            </motion.div>
          </div>
          <div>
            <ul className="space-y-2 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[40px] xl:text-[50px]">
              {BEFORE.map((t, i) => (
                <Line key={t} text={t} progress={scrollYProgress} i={i} n={BEFORE.length} />
              ))}
            </ul>
            <motion.p style={{ opacity: finalOpacity, y: finalY }} className="mt-10 max-w-[22ch] text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[40px] xl:text-[50px]">
              So we built <span className="rounded-[8px] bg-lime px-2 text-ink">one place</span> for all of it.
            </motion.p>
            <motion.p style={{ opacity: finalOpacity }} className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-cloud/70">
              Every workflow in Flink was tested in our own office first. That is why it fits a company of 50 people rather than a corporation of 5,000.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  )
}
