import { useEffect, useRef } from 'react'
import styles from './Editorial.module.css'

export default function ScrollHint({ label }: { label: string }) {
  const hint = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = hint.current
    if (!element) return

    function sync() {
      element?.toggleAttribute('data-scrolled', window.scrollY > 0)
    }

    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [])

  return (
    <div ref={hint} className={styles.heroScrollHint} data-hero-scroll-hint aria-hidden="true">
      <span className={styles.heroScrollLabel} data-hero-scroll-label>{label}</span>
      <svg viewBox="0 0 30 48" fill="none">
        <rect x="4" y="2" width="22" height="32" rx="11" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="15" cy="11" r="2" fill="var(--orchid)" />
        <path d="m11 41 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
