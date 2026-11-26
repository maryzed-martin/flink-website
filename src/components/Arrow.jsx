export default function Arrow({ className = 'size-4', down = false }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" style={down ? { transform: 'rotate(135deg)' } : undefined}>
      <path d="M4 12L12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
