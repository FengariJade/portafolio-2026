import { useSyncExternalStore } from 'react'

const storageKey = 'kv-portfolio-motion'
const changeEvent = 'portfolio-motion-preference'
let sessionOverride: boolean | undefined

export function getMotionEnabled(): boolean {
  if (sessionOverride !== undefined) return sessionOverride
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored === 'on' || stored === 'off') return stored === 'on'
  } catch {
    // The default applies when storage is unavailable.
  }
  return true
}

export function setMotionEnabled(enabled: boolean) {
  try {
    localStorage.setItem(storageKey, enabled ? 'on' : 'off')
    sessionOverride = undefined
  } catch {
    sessionOverride = enabled
  }
  window.dispatchEvent(new Event(changeEvent))
}

export function subscribeToMotion(listener: () => void) {
  window.addEventListener(changeEvent, listener)
  window.addEventListener('storage', listener)
  return () => {
    window.removeEventListener(changeEvent, listener)
    window.removeEventListener('storage', listener)
  }
}

export function useMotionEnabled() {
  return useSyncExternalStore<boolean | null>(subscribeToMotion, getMotionEnabled, () => null)
}
