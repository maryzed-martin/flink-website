import { LOGO_VIEWBOX, ASTERISK, LETTERS, TM } from './logo-paths.js'

/** The Flink wordmark. `tone` is the letter colour; the asterisk is always lime. */
export default function Logo({ tone = '#1F1F1F', className = '', title = 'Flink' }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={title}>
      <path d={ASTERISK} fill="#B6DD4A" />
      {LETTERS.map((l) => (
        <path key={l.key} d={l.d} fill={tone} />
      ))}
      {TM.map((d, i) => (
        <path key={i} d={d} fill="#B6DD4A" />
      ))}
    </svg>
  )
}

export function Asterisk({ className = '', fill = '#B6DD4A' }) {
  return (
    <svg viewBox="1.5 5.5 25 23.5" className={className} aria-hidden="true">
      <path d={ASTERISK} fill={fill} />
    </svg>
  )
}
