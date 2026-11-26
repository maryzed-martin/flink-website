import { useSyncExternalStore } from 'react'
import { SOON } from './sitemap.js'

// Tiny hash router so the whole site still ships as one file.
// '#pricing' is the pricing page, a name in SOON is a placeholder page, anything else is the home page.
const subscribe = (cb) => { window.addEventListener('hashchange', cb); return () => window.removeEventListener('hashchange', cb) }
const getHash = () => window.location.hash

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getHash, () => '')
  if (hash === '#pricing' || hash === '#pricing-contact') return { page: 'pricing', hash }
  const slug = hash.slice(1)
  if (SOON[slug]) return { page: 'soon', hash, slug }
  return { page: 'home', hash }
}
