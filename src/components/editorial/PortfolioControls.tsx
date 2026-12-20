'use client'

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { ArrowUp, Home, Mail, Moon, Play, Pause, Plus, Sun } from 'lucide-react'
import Link from 'next/link'
import { useLang } from '@/lib/LangContext'
import ContactDialog from './ContactDialog'
import ProjectBackdrop from './ProjectBackdrop'
import { portfolioHomeRequest, portfolioLayoutEvent, projectSceneEvent } from './portfolioMotionEvents'
import { setMotionEnabled, useMotionEnabled } from './motionPreference'
import styles from './Editorial.module.css'

type Theme = 'light' | 'dark'
const themeKey = 'kv-portfolio-theme'

export default function PortfolioControls({ children, detail = false }: { children: ReactNode; detail?: boolean }) {
  const { lang, toggleLang } = useLang()
  const es = lang === 'es'
  const root = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const contact = useRef<HTMLDialogElement>(null)
  const [theme, setTheme] = useState<Theme>()
  const [open, setOpen] = useState(false)
  const motionEnabled = useMotionEnabled()

  useEffect(() => {
    if (detail) return
    let disposed = false
    let release: (() => void) | undefined
    void import('./solidScene').then(({ mountSolids }) => {
      if (!disposed && root.current) release = mountSolids(root.current)
    }).catch(error => console.warn('3D decorations unavailable; using fallback', error))
    return () => { disposed = true; release?.() }
  }, [detail])

  useEffect(() => {
    root.current?.dispatchEvent(new Event(portfolioLayoutEvent))
  }, [lang])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(themeKey)
      if (stored === 'light' || stored === 'dark') setTheme(stored)
    } catch {
      // The system preference still applies when storage is unavailable.
    }
  }, [])

  useEffect(() => {
    if (!open) return

    function closeOnOutside(event: PointerEvent) {
      if (!(event.target instanceof Node) || menu.current?.contains(event.target)) return
      if (menu.current?.contains(document.activeElement)) trigger.current?.focus({ preventScroll: true })
      setOpen(false)
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }

    document.addEventListener('pointerdown', closeOnOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  useEffect(() => {
    const site = root.current
    if (!site) return
    const closeMenu = () => setOpen(false)
    if (!detail) site.addEventListener(projectSceneEvent, closeMenu)
    let release: (() => void) | undefined
    let disposed = false

    async function startMotion() {
      if (!motionEnabled) return

      try {
        if (detail) {
          const { initMenu } = await import('./menuMotion')
          if (!disposed) release = initMenu(site!)
        } else {
          const motion = await import('./portfolioMotion')
          const fontsReady = document.fonts?.ready
          if (fontsReady) {
            let timer: ReturnType<typeof setTimeout> | undefined
            await Promise.race([fontsReady, new Promise<void>(resolve => { timer = setTimeout(resolve, 1200) })])
            clearTimeout(timer)
          }
          if (disposed) return
          release = motion.startPortfolioMotion(site!)
          void fontsReady?.then(() => {
            if (!disposed) site!.dispatchEvent(new Event(portfolioLayoutEvent))
          })
        }
      } catch (error) {
        console.warn('Portfolio motion could not start', error)
      }
    }

    void startMotion()
    return () => {
      disposed = true
      site.removeEventListener(projectSceneEvent, closeMenu)
      release?.()
    }
  }, [detail, motionEnabled])

  function toggleTheme() {
    const current = theme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    const next = current === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(themeKey, next)
    } catch {
      // Keep the selection for this visit.
    }
  }

  function closeMenu() {
    trigger.current?.focus({ preventScroll: true })
    setOpen(false)
  }

  function openContact() {
    closeMenu()
    contact.current?.showModal()
  }

  function goHome(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    closeMenu()
    const handled = root.current?.dispatchEvent(new Event(portfolioHomeRequest, { cancelable: true })) === false
    if (!handled) return
    event.preventDefault()
    if (window.location.hash !== '#intro') window.history.pushState(null, '', '#intro')
  }

  return (
    <div ref={root} className={styles.site} data-theme={theme} data-motion={motionEnabled === null ? undefined : motionEnabled ? 'on' : 'off'} lang={lang}>
      <div className={styles.atmosphere} aria-hidden="true"><div data-motion-iris /><div data-motion-orchid /></div>
      {!detail && <ProjectBackdrop />}
      <div className={styles.pointer} data-motion-pointer aria-hidden="true" />
      <a href="#main-content" className={styles.skip}>{es ? 'Ir al contenido' : 'Skip to content'}</a>
      <div
        ref={menu}
        className={styles.cornerMenu}
        data-corner-menu
        data-menu-open={open}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
      >
        <button
          ref={trigger}
          type="button"
          className={styles.menuButton}
          data-menu-toggle
          onClick={() => setOpen(current => !current)}
          aria-controls="portfolio-preferences"
          aria-expanded={open}
          aria-label={es ? (open ? 'Cerrar menú' : 'Abrir menú') : (open ? 'Close menu' : 'Open menu')}
        >
          <Plus size={26} strokeWidth={2} aria-hidden="true" data-menu-icon />
        </button>
        <div id="portfolio-preferences" className={styles.menuOptions} aria-hidden={!open}>
          <Link
            className={`${styles.menuOption} ${styles.menuHome}`}
            href={detail ? "/#intro" : "#intro"}
            data-menu-option
            tabIndex={open ? 0 : -1}
            onClick={detail ? () => setOpen(false) : goHome}
            aria-label={es ? 'Volver al inicio' : 'Back to home'}
            title={es ? 'Inicio' : 'Home'}
          >
            {detail ? <Home size={19} aria-hidden="true" /> : <ArrowUp size={19} aria-hidden="true" />}
          </Link>
          <button
            type="button"
            className={`${styles.menuOption} ${styles.menuContact}`}
            data-menu-option
            tabIndex={open ? 0 : -1}
            onClick={openContact}
            aria-controls="portfolio-contact-dialog"
            aria-haspopup="dialog"
            aria-label={es ? 'Abrir contacto' : 'Open contact'}
            title={es ? 'Contacto' : 'Contact'}
          >
            <Mail size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.menuOption} ${styles.menuTheme}`}
            data-menu-option
            tabIndex={open ? 0 : -1}
            onClick={toggleTheme}
            aria-label={es ? 'Cambiar tema claro u oscuro' : 'Toggle light or dark theme'}
          >
            <Moon className={styles.moon} size={19} aria-hidden="true" />
            <Sun className={styles.sun} size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${styles.menuOption} ${styles.menuLanguage}`}
            data-menu-option
            tabIndex={open ? 0 : -1}
            onClick={toggleLang}
            aria-label={es ? 'Switch to English' : 'Cambiar a español'}
          >
            {es ? 'EN' : 'ES'}
          </button>
          <button
            type="button"
            className={`${styles.menuOption} ${styles.menuMotion}`}
            data-menu-option
            tabIndex={open ? 0 : -1}
            onClick={() => setMotionEnabled(!motionEnabled)}
            aria-label={motionEnabled ? (es ? 'Desactivar animaciones' : 'Disable animations') : (es ? 'Activar animaciones' : 'Enable animations')}
            title={motionEnabled ? (es ? 'Desactivar animaciones' : 'Disable animations') : (es ? 'Activar animaciones' : 'Enable animations')}
          >
            {motionEnabled ? <Pause size={19} aria-hidden="true" /> : <Play size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {children}
      <ContactDialog dialogRef={contact} />
    </div>
  )
}


