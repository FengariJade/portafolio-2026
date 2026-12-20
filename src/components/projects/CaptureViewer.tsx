'use client'

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Expand, Moon, Pause, Play, Sun, X } from 'lucide-react'
import type { ProjectCapture } from '@/data/priorityStudies'
import { useMotionEnabled } from '../editorial/motionPreference'
import styles from './CaseStudy.module.css'

type SlideDirection = 1 | -1
type SlideRequest = { index: number; direction: SlideDirection }
type CarouselState = {
  active: number
  previous: number | null
  pending: SlideRequest | null
  direction: SlideDirection
}

function queueCapture(current: CarouselState, index: number, count: number, direction?: SlideDirection): CarouselState {
  const target = (index + count) % count
  const basis = current.pending?.index ?? current.active
  if (target === basis) return current
  if (target === current.active) return { ...current, pending: null }
  return {
    ...current,
    pending: { index: target, direction: direction ?? (target > basis ? 1 : -1) },
  }
}

function activateCapture(current: CarouselState, request: SlideRequest): CarouselState {
  if (current.pending !== request || current.previous !== null) return current
  return {
    active: request.index,
    previous: current.active,
    pending: null,
    direction: request.direction,
  }
}

export default function CaptureViewer({ captures, title, es }: { captures: ProjectCapture[]; title: string; es: boolean }) {
  const locale = es ? 0 : 1
  const [carousel, setCarousel] = useState<CarouselState>({ active: 0, previous: null, pending: null, direction: 1 })
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const motionEnabled = useMotionEnabled()
  const [pauseChoice, setPauseChoice] = useState<boolean | null>(null)
  const paused = pauseChoice ?? motionEnabled !== true
  const [controlsVisible, setControlsVisible] = useState(false)
  const [keyboardActive, setKeyboardActive] = useState(false)
  const [inView, setInView] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [ratios, setRatios] = useState<Record<string, number>>({})
  const stage = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>()
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null)
  const suppressImageClick = useRef(false)
  const { active: selected, previous, pending, direction } = carousel
  const active = captures[selected]
  const count = captures.length
  const hasThemes = captures.some(capture => capture.dark)
  const source = (capture: ProjectCapture) => theme === 'dark' && capture.dark ? capture.dark : capture.image
  const image = source(active)
  const pendingImage = pending ? source(captures[pending.index]) : null
  const slideDirection = direction > 0 ? 'forward' : 'backward'

  useEffect(() => {
    const observer = new IntersectionObserver(entries => setInView(entries[0].isIntersecting), { threshold: .2 })
    if (stage.current) observer.observe(stage.current)
    return () => {
      observer.disconnect()
      if (hideTimer.current) clearTimeout(hideTimer.current)
    }
  }, [])

  useEffect(() => {
    if (paused || controlsVisible || keyboardActive || expanded || !inView || count < 2 || pending || previous !== null) return
    const timer = setTimeout(() => setCarousel(current => queueCapture(current, current.active + 1, count, 1)), 5000)
    return () => clearTimeout(timer)
  }, [paused, controlsVisible, keyboardActive, expanded, inView, selected, count, theme, pending, previous])

  useEffect(() => {
    if (!pending || previous !== null) return
    const surface = expanded ? dialog.current : stage.current
    const nextImage = surface?.querySelector<HTMLImageElement>('[data-slide-state="pending"]')
    if (nextImage?.complete && nextImage.naturalWidth > 0) {
      setCarousel(current => activateCapture(current, pending))
    }
  }, [pending, pendingImage, previous, expanded])

  useEffect(() => {
    if (previous === null) return
    const finish = () => setCarousel(current => current.previous === previous ? { ...current, previous: null } : current)
    if (!motionEnabled) {
      finish()
      return
    }
    const timer = setTimeout(finish, 560)
    return () => clearTimeout(timer)
  }, [previous, selected, motionEnabled])

  useEffect(() => {
    for (const container of [stage.current, dialog.current]) {
      const rail = container?.querySelector<HTMLElement>(`.${styles.thumbnailRail}`)
      const current = rail?.querySelector<HTMLElement>('[aria-pressed="true"]')
      if (!rail || !current) continue
      const left = current.offsetLeft - (rail.clientWidth - current.offsetWidth) / 2
      rail.scrollTo({ left: Math.max(0, left), behavior: 'instant' })
    }
  }, [selected, ratios, expanded])

  function reveal() {
    setControlsVisible(true)
    if (hideTimer.current) clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setControlsVisible(false), 2200)
  }

  function hide() {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    setControlsVisible(false)
  }

  function select(index: number) {
    setCarousel(current => queueCapture(current, index, count))
    reveal()
  }

  function step(direction: SlideDirection) {
    setCarousel(current => queueCapture(current, (current.pending?.index ?? current.active) + direction, count, direction))
    reveal()
  }

  function handleKeys(event: KeyboardEvent) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowRight' ? 1 : -1)
  }

  function openImage() {
    setExpanded(true)
    dialog.current?.showModal()
  }

  function startSwipe(event: PointerEvent<HTMLElement>) {
    suppressImageClick.current = false
    if (event.pointerType === 'mouse' || count < 2 || !event.isPrimary) return
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    reveal()
  }

  function finishSwipe(event: PointerEvent<HTMLElement>) {
    const start = gesture.current
    gesture.current = null
    if (!start || start.id !== event.pointerId) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) < 42 || Math.abs(dx) <= Math.abs(dy) * 1.3) return
    suppressImageClick.current = event.currentTarget.tagName === 'BUTTON'
    step(dx < 0 ? 1 : -1)
  }

  function recordRatio(src: string, img: HTMLImageElement) {
    if (!img.naturalHeight) return
    const ratio = img.naturalWidth / img.naturalHeight
    setRatios(previous => previous[src] === ratio ? previous : { ...previous, [src]: ratio })
  }

  function changeTheme(next: 'light' | 'dark') {
    if (next === theme) return
    setTheme(next)
    setCarousel(current => ({ ...current, previous: null, pending: current.pending ? { ...current.pending } : null }))
  }

  function renderSlides(sizes: string, surface: 'main' | 'dialog') {
    const layers: Array<{ index: number; state: 'outgoing' | 'incoming' | 'current' | 'pending' }> = []
    if (previous !== null) layers.push({ index: previous, state: 'outgoing' })
    layers.push({ index: selected, state: previous === null ? 'current' : 'incoming' })
    if (pending && pending.index !== previous) layers.push({ index: pending.index, state: 'pending' })

    return layers.map(({ index, state }) => {
      const capture = captures[index]
      const src = source(capture)
      const visible = state === 'current' || state === 'incoming'
      return <Image
        key={`${index}-${src}`}
        src={src}
        alt={visible ? capture.title[locale] : ''}
        aria-hidden={!visible}
        width={1440}
        height={900}
        sizes={sizes}
        loading={state !== 'outgoing' && (surface === 'main' || expanded) ? 'eager' : undefined}
        className={styles.captureImage}
        data-slide-state={state}
        onLoad={event => {
          recordRatio(src, event.currentTarget)
          if (state === 'pending' && pending && surface === (expanded ? 'dialog' : 'main')) {
            setCarousel(current => activateCapture(current, pending))
          }
        }}
        onError={() => {
          if (state === 'pending' && surface === (expanded ? 'dialog' : 'main')) {
            setCarousel(current => current.pending === pending ? { ...current, pending: null } : current)
          }
        }}
      />
    })
  }

  const pager = (
    <div className={styles.thumbnailRail} role="group" aria-label={es ? 'Seleccionar captura' : 'Select screenshot'}>
      {captures.map((capture, index) => (
        <button key={capture.image} type="button" aria-label={capture.title[locale]} aria-pressed={selected === index} title={capture.title[locale]} onClick={() => select(index)}>
          <Image src={source(capture)} alt="" width={160} height={100} sizes="120px" />
        </button>
      ))}
    </div>
  )

  return (
    <section className={styles.gallery} data-case-gallery aria-label={title}>
      <div className={styles.galleryBar} data-case-gallery-bar>
        <div><h2>{title}</h2><span>{String(selected + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span></div>
        <div className={styles.galleryActions}>
          {hasThemes && <div className={styles.themeSwitch} role="group" aria-label={es ? 'Tema de las capturas' : 'Screenshot theme'}>
            <button type="button" aria-pressed={theme === 'light'} onClick={() => changeTheme('light')}><Sun size={16} />{es ? 'Claro' : 'Light'}</button>
            <button type="button" aria-pressed={theme === 'dark'} onClick={() => changeTheme('dark')}><Moon size={16} />{es ? 'Oscuro' : 'Dark'}</button>
          </div>}
          {count > 1 && <button type="button" className={styles.roundButton} onClick={() => setPauseChoice(!paused)} aria-label={paused ? (es ? 'Reproducir capturas' : 'Play screenshots') : (es ? 'Pausar capturas' : 'Pause screenshots')} title={paused ? (es ? 'Reproducir' : 'Play') : (es ? 'Pausar' : 'Pause')}>{paused ? <Play size={17} /> : <Pause size={17} />}</button>}
          <button type="button" className={styles.roundButton} onClick={openImage} aria-label={es ? 'Ampliar captura' : 'Enlarge screenshot'}><Expand size={18} /></button>
        </div>
      </div>
      <figure className={styles.viewer} data-case-viewer data-theme={theme}>
        <div
          ref={stage}
          className={styles.viewerStage}
          data-case-viewer-stage
          data-controls={controlsVisible || keyboardActive}
          style={{ '--capture-ratio': active.aspectRatio ?? ratios[image] ?? 1.6 } as CSSProperties}
          onPointerEnter={reveal}
          onPointerMove={reveal}
          onPointerLeave={hide}
          onFocusCapture={event => { if (event.target.matches(':focus-visible')) setKeyboardActive(true); reveal() }}
          onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardActive(false) }}
          onKeyDown={handleKeys}
        >
          <button className={styles.imageButton} data-slide-direction={slideDirection} type="button"
            onPointerDown={startSwipe} onPointerUp={finishSwipe} onPointerCancel={() => { gesture.current = null }}
            onClick={event => { if (suppressImageClick.current && event.detail !== 0) suppressImageClick.current = false; else openImage() }}
            aria-label={es ? 'Ver captura ampliada' : 'View enlarged screenshot'}>
            {renderSlides('(max-width: 700px) 100vw, 90vw', 'main')}
          </button>
          <span className={styles.viewerRevealMask} data-case-viewer-mask aria-hidden="true" />
          {count > 1 && <>
            <div className={styles.viewerArrows}>
              <button type="button" onClick={() => step(-1)} aria-label={es ? 'Captura anterior' : 'Previous screenshot'}><ArrowLeft size={19} /></button>
              <button type="button" onClick={() => step(1)} aria-label={es ? 'Captura siguiente' : 'Next screenshot'}><ArrowRight size={19} /></button>
            </div>
            {pager}
          </>}
        </div>
        <figcaption className={styles.caption} aria-live={paused ? 'polite' : 'off'}>
          <div><strong>{active.title[locale]}</strong><p>{active.description[locale]}</p></div>
          {theme === 'dark' && !active.dark && <span>{es ? 'Vista disponible en tema original' : 'Available in original theme'}</span>}
        </figcaption>
      </figure>
      <dialog ref={dialog} className={styles.dialog} onClose={() => setExpanded(false)} onKeyDown={handleKeys} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label={es ? 'Cerrar captura' : 'Close screenshot'}><X size={24} /></button>
        <div className={styles.dialogSlideStage} data-slide-direction={slideDirection}
          onPointerDown={startSwipe} onPointerUp={finishSwipe} onPointerCancel={() => { gesture.current = null }}>
          {renderSlides('95vw', 'dialog')}
        </div>
        {count > 1 && <>
          <div className={styles.dialogArrows}>
            <button type="button" onClick={() => step(-1)} aria-label={es ? 'Captura anterior' : 'Previous screenshot'}><ArrowLeft size={22} /></button>
            <button type="button" onClick={() => step(1)} aria-label={es ? 'Captura siguiente' : 'Next screenshot'}><ArrowRight size={22} /></button>
          </div>
          {pager}
        </>}
      </dialog>
    </section>
  )
}
