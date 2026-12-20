import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type Lenis from 'lenis'
import { projectReturnRequest, projectSceneEvent, projectScrollRequest } from './portfolioMotionEvents'
import { addDesignTitleAccents, addProjectTitleAccents } from './projectTitleMotion'

const zoomIn = .8
const alignStart = .12
const alignEnd = .72
const scanStart = 1.48
const titleTravel = 3.12
const galleryStart = titleTravel + .82
const pageLength = .96
const casesPerPage = 2

const arrivals = [
  { y: 116, scale: .95 },
  { y: -124, rotation: 4 },
  { scale: .57, rotation: -7 },
  { x: 145, rotation: 7, y: -26 },
  { y: 98, rotation: -5, x: -49 },
  { scale: 1.24, y: -35 },
  { x: -126, rotation: -8, y: -53 },
  { y: 17, scale: .92, rotation: 9 },
  { x: 85, y: 124, scale: .78, rotation: -3 },
]

const shutters = [
  'inset(100% 0 0 0)', 'inset(0 0 100% 0)', 'inset(32% 23% 32% 23%)', 'inset(0 100% 0 0)',
  'polygon(0 35%, 100% 75%, 100% 100%, 0 100%)', 'inset(20% 20% 20% 20%)', 'inset(0 0 0 100%)',
  'polygon(50% 15%, 85% 50%, 50% 85%, 15% 50%)', 'inset(0 13% 100% 13%)',
]

function inkHeight(words: HTMLElement[]) {
  const context = document.createElement('canvas').getContext('2d')
  if (!context) return words[0].offsetHeight
  const optical = words.map(word => {
    const { fontStyle, fontWeight, fontSize, fontFamily } = getComputedStyle(word)
    context.font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`
    return context.measureText(word.textContent ?? '')
  })
  return Math.max(...optical.map(size => size.actualBoundingBoxAscent)) + Math.max(...optical.map(size => size.actualBoundingBoxDescent))
}

export function mountProjectSequence(root: HTMLElement, section: HTMLElement, rail: HTMLElement, lenis: Lenis) {
  const stage = section.querySelector<HTMLElement>('[data-project-scroll]')
  const intro = stage?.querySelector<HTMLElement>('[data-project-intro]')
  const title = intro?.querySelector<HTMLElement>('h2')
  const caption = intro?.querySelector<HTMLElement>('[data-project-caption]')
  const openGallery = intro?.querySelector<HTMLButtonElement>('[data-project-enter]')
  const gallery = stage?.querySelector<HTMLElement>('[data-project-rail]')
  const bridge = stage?.querySelector<HTMLElement>('[data-design-bridge]')
  const design = section.querySelector<HTMLElement>('#design')
  const heading = design?.querySelector<HTMLElement>('[data-design-heading]')
  const backdrop = root.querySelector<HTMLElement>('[data-project-world]')
  const cards = Array.from(rail.querySelectorAll<HTMLElement>('[data-project-item]'))
  if (!stage || !intro || !title || !caption || !openGallery || !gallery || !bridge || !design || !heading || !backdrop || !cards.length) return

  const words = Array.from(title.querySelectorAll<HTMLElement>('[data-project-word]'))
  const [first, second] = words
  const bridgeTitle = bridge.querySelector<HTMLElement>('[data-design-bridge-title]')
  const upperLine = bridgeTitle?.querySelector<HTMLElement>('[data-design-line="0"]')
  const lowerLine = bridgeTitle?.querySelector<HTMLElement>('[data-design-line="1"]')
  if (!first || !second || !bridgeTitle || !upperLine || !lowerLine) return

  const collectDesignLetters = () => [upperLine, lowerLine].flatMap((line, row) => {
    const letters = Array.from(line.querySelectorAll<HTMLElement>('[data-design-letter]')).reverse()
    return letters.map((letter, index) => ({
      letter,
      delay: index * (row === 0 ? .023 : .063) + row * .05,
      distance: row === 0 ? -133 : 138,
      rotation: row === 0 ? 82 : -82,
    }))
  })

  const pageCount = Math.ceil(cards.length / casesPerPage)
  const last = galleryStart + (pageCount - 1) * pageLength
  const handoff = last + .48
  const designStart = handoff + .46
  const dock = designStart + .87
  const finish = dock + .96
  const titleSwap = finish - .13
  stage.dataset.projectPhase = 'intro'
  stage.dataset.scrollDriven = 'true'
  const chapter = { value: 0 }
  const camera = { zoom: 0, pan: 0, dock: 0 }
  const smooth = gsap.parseEase('sine.inOut')
  const settle = gsap.parseEase('power3.out')
  const unit = gsap.utils.clamp(0, 1)
  const effects = cards.map((item, index) => {
    const card = item.querySelector('[data-motion-case]')
    const mark = item.querySelector('[data-motif-figure]')
    const frame = item.querySelector('[data-case-frame]')
    const shape = item.querySelector('[data-case-geometry]')
    const direction = index % 2 === 0 ? 1 : -1
    const shutter = shutters[index % shutters.length]
    const frameOpen = shutter.startsWith('polygon') ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' : 'inset(0% 0% 0% 0%)'
    const entrance = gsap.timeline({ paused: true, defaults: { duration: 1, ease: 'power3.out' } })
      .fromTo(card, { ...arrivals[index % arrivals.length], opacity: 0 }, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 }, 0)
      .fromTo(frame, { clipPath: shutter }, { clipPath: frameOpen, duration: .82, ease: 'power2.inOut' }, .05)
      .fromTo(item.querySelector('[data-case-story]'), { y: index % 3 === 1 ? -20 : 22, opacity: .12 }, { y: 0, opacity: 1, duration: .72 }, .16)
      .fromTo(mark, { y: direction * -30, rotation: direction * -30, opacity: 0 }, { y: 0, rotation: 0, opacity: 1 }, 0)
      .fromTo(shape, { x: direction * 48, rotation: direction * 45, scale: .64, opacity: 0 }, { x: 0, rotation: 0, scale: 1, opacity: .78, duration: .82 }, .12)
      .fromTo(item.querySelector('[data-case-coordinate]'), { x: -direction * 19, opacity: 0 }, { x: 0, opacity: 1, duration: .58 }, .35)
      .fromTo(item.querySelector('[data-case-trail]'), { x: direction * 32, opacity: 0 }, { x: 0, opacity: 1, duration: .7 }, .16)
      .fromTo(item.querySelector('[data-motion-case-highlight]'), { scaleX: 0 }, { scaleX: 1 }, 0)
    return entrance
  })

  const sequence = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } })
    .to(caption, { y: 16, opacity: 0, duration: .22 }, zoomIn - .12)
    .to(camera, { zoom: 1, duration: scanStart - zoomIn }, zoomIn)
    .to(camera, { pan: 1, duration: titleTravel - scanStart, ease: 'sine.inOut' }, scanStart)
    .to(camera, { dock: 1, duration: finish - dock, ease: 'power2.inOut' }, dock)
    .to(lowerLine, { opacity: 0, yPercent: 18, duration: .5 }, dock + .16)

  addProjectTitleAccents(sequence, intro, scanStart - .16, titleTravel - .04)
  addDesignTitleAccents(sequence, bridge, designStart, dock + .12)
  bridge.querySelectorAll('[data-design-solid]').forEach((model, index) => {
    sequence.fromTo(model,
      { autoAlpha: 0, y: index % 2 ? 90 : -70, rotation: index % 2 ? -25 : 32, scale: .45 },
      { autoAlpha: 1, y: 0, rotation: 0, scale: 1, duration: .42, ease: 'back.out(1.35)' },
      designStart + .07 + index * .1)
      .to(model, { y: index % 2 ? -45 : 35, rotation: index % 2 ? 25 : -20, scale: .5, autoAlpha: 0, duration: .4 }, dock + index * .05)
  })

  // Cache geometry on refresh; the scroll handler only updates the camera and rail.
  const geometry = { width: 1, height: 1, rollWidth: 1, railWidth: 1, fit: 1, close: 1, bridgeFit: 1, dockX: 0, dockY: 0, dockScale: 1 }
  const stack = [{ x: 0, y: -54 }, { x: 0, y: 54 }]
  let titleLetters: { letter: HTMLElement; center: number; halfWidth: number; rise: number; rotation: number }[] = []
  let designLetters = collectDesignLetters()
  let lastLetterTime = -1
  let lettersAnimating = false
  const fitTitles = () => {
    geometry.width = stage.clientWidth
    geometry.height = stage.clientHeight
    geometry.rollWidth = title.offsetWidth
    geometry.railWidth = (rail.scrollWidth - rail.clientWidth) / Math.max(1, pageCount - 1)
    geometry.fit = Math.min(1.48, geometry.width * .92 / geometry.rollWidth)
    words.forEach((word, index) => {
      stack[index].x = (geometry.rollWidth - word.offsetWidth) / 2 - word.offsetLeft
    })
    titleLetters = words.flatMap((word, row) => Array.from(word.querySelectorAll<HTMLElement>('[data-project-letter]'), (letter, index) => ({
      letter,
      center: word.offsetLeft + letter.offsetLeft + letter.offsetWidth / 2,
      halfWidth: letter.offsetWidth / 2,
      rise: (index % 2 ? -1 : 1) * (24 + (index * 13 + row * 7) % 29),
      rotation: (index % 2 ? -1 : 1) * (7 + (index * 3) % 11),
    })))
    designLetters = collectDesignLetters()
    lastLetterTime = -1
    geometry.close = Math.max(geometry.fit, geometry.height * .8 / Math.max(1, inkHeight(words)))
    geometry.bridgeFit = Math.min(1, geometry.width * .89 / bridgeTitle.offsetWidth)
    const roomForCopy = Math.max(64, geometry.height * .5 - caption.offsetHeight - 16)
    intro.style.setProperty('--caption-offset', `${Math.min(roomForCopy, title.offsetHeight * geometry.fit * 1.02 + 20)}px`)
  }

  const setBackdrop = gsap.quickSetter(backdrop, 'opacity')
  let visibleIndex = -1
  let phase = ''
  let designShift = 0
  const clearTitleLetters = () => {
    titleLetters.forEach(({ letter }) => {
      letter.style.removeProperty('transform')
      letter.style.removeProperty('filter')
      letter.style.removeProperty('opacity')
    })
    lettersAnimating = false
  }
  const render = (time: number) => {
    sequence.time(time, true)
    // Sample the opening poses even at scroll progress zero, including after a refresh.
    const stacked = 1 - smooth(unit((time - alignStart) / (alignEnd - alignStart)))
    words.forEach((word, index) => {
      const { x, y } = stack[index]
      word.style.transform = `translate3d(${x * stacked}px, ${y * stacked}%, 0)`
    })
    stage.dataset.projectTitleReady = 'true'

    const letterTime = gsap.utils.clamp(0, dock - designStart, time - designStart)
    if (letterTime !== lastLetterTime) {
      lastLetterTime = letterTime
      designLetters.forEach(({ letter, delay, distance, rotation }) => {
        const progress = unit((letterTime - delay) / .48)
        const offset = 1 - settle(progress)
        letter.style.transform = `translate3d(0, ${distance * offset}%, 0) rotate(${rotation * offset}deg)`
        letter.style.opacity = String(unit(progress * 1.6))
      })
    }
    const entering = smooth(gsap.utils.clamp(0, 1, (time - titleTravel) / (galleryStart - titleTravel)))
    const leaving = smooth(gsap.utils.clamp(0, 1, (time - handoff) / (designStart - handoff)))
    intro.style.transform = `translate3d(${-104 * entering}%, 0, 0)`
    gallery.style.transform = `translate3d(${104 * (1 - entering) - 34 * leaving}%, 0, 0)`
    gallery.style.opacity = String(1 - leaving)
    const zoomWidth = geometry.close * geometry.rollWidth
    const scan = Math.max(0, zoomWidth - geometry.width + 72)
    const cameraX = scan * (camera.zoom / 2 - camera.pan)
    const scale = gsap.utils.interpolate(geometry.fit, geometry.close, camera.zoom)
    title.style.transform = `translate3d(${cameraX}px, 0, 0) scale(${scale})`
    // A letter settles as the moving camera brings it into the central reading area.
    if (time > zoomIn && time < titleTravel) {
      const blend = smooth(unit((time - zoomIn) / .42)) * (1 - smooth(unit((time - titleTravel + .20) / .20)))
      titleLetters.forEach(({ letter, center, halfWidth, rise, rotation }) => {
        const x = .5 + (cameraX + (center - geometry.rollWidth / 2) * scale) / geometry.width
        const margin = (halfWidth * scale + geometry.height * .13 + 20) / geometry.width
        if (x < -margin || x > 1 + margin) {
          letter.style.opacity = '0'
          letter.style.removeProperty('filter')
          letter.style.removeProperty('transform')
          return
        }
        const incoming = blend * smooth(unit((x - .65) / .48))
        const outgoing = blend * smooth(unit((.14 - x) / .26))
        const blur = Math.max(incoming, outgoing * .85)
        if (blur < .005) {
          letter.style.removeProperty('transform')
          letter.style.removeProperty('filter')
          letter.style.removeProperty('opacity')
        } else {
          letter.style.transform = `translate3d(0, ${rise * incoming}%, 0) rotate(${rotation * incoming}deg)`
          letter.style.filter = `blur(${(14 * blur / scale).toFixed(2)}px)`
          letter.style.opacity = String(1 - .48 * blur)
        }
      })
      lettersAnimating = true
    } else if (lettersAnimating) clearTitleLetters()
    const dockScale = gsap.utils.interpolate(geometry.bridgeFit, geometry.dockScale, camera.dock)
    bridgeTitle.style.transform = `translate3d(${camera.dock * geometry.dockX}px, ${camera.dock * geometry.dockY}px, 0) scale(${dockScale})`
    // The full-screen title and the real section heading never occupy the same frame.
    bridgeTitle.style.opacity = String(1 - smooth(unit((time - titleSwap + .13) / .13)))
    heading.style.opacity = String(smooth(unit((time - titleSwap) / (finish - titleSwap))))
    stage.toggleAttribute('data-design-title-settled', time >= titleSwap)
    design.style.opacity = String(smooth(unit((time - finish + .48) / .32)))
    const dockReveal = smooth(gsap.utils.clamp(0, 1, (time - dock - .12) / .59))
    const shift = -(finish - time) * geometry.height * dockReveal
    if (shift !== designShift) {
      designShift = shift
      // Hold the landing point still until the pin releases and normal scrolling resumes.
      design.style.transform = shift ? `translate3d(0, ${shift}px, 0)` : ''
    }
    const elapsed = gsap.utils.clamp(0, last - galleryStart, time - galleryStart)
    const page = Math.floor(elapsed / pageLength)
    const fraction = smooth(unit((elapsed - page * pageLength - .24) / (pageLength - .36)))
    const progress = chapter.value = Math.min(pageCount - 1, page + fraction)
    rail.scrollLeft = Math.round(progress * geometry.railWidth)
    const nearest = Math.round(progress)
    if (nearest !== visibleIndex) {
      visibleIndex = nearest
      stage.dataset.projectIndex = String(nearest * casesPerPage + 1)
      stage.dataset.projectPage = String(nearest + 1)
    }

    effects.forEach((effect, index) => {
      const page = Math.floor(index / casesPerPage)
      const delay = index % casesPerPage * .08
      const proximity = smooth(unit(1 - Math.abs(progress - page) / (.94 - delay)))
      const arrival = page === 0 ? smooth(unit((time - titleTravel - delay) / .55)) : 1
      const amount = proximity * arrival
      if (effect.progress() !== amount) effect.progress(amount, true)
    })
    const nextPhase = time < zoomIn ? 'intro'
      : time < titleTravel ? 'scan'
      : time < galleryStart ? 'enter-gallery'
      : time < handoff ? 'gallery'
      : time < designStart ? 'leave-gallery'
      : time < finish - .48 ? 'design'
      : 'dock'
    if (phase === nextPhase) return
    phase = nextPhase
    stage.dataset.projectPhase = phase
    intro.inert = phase !== 'intro'
    gallery.inert = phase !== 'gallery'
  }

  const setScene = (active: boolean) => {
    if (!active) {
      delete root.dataset.projectActive
    } else if (!root.hasAttribute('data-project-active')) {
      if (root.querySelector('[data-corner-menu]')?.contains(document.activeElement)) title.focus({ preventScroll: true })
      root.dataset.projectActive = 'true'
      root.dispatchEvent(new Event(projectSceneEvent))
    }
  }

  const pin = ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: () => `+=${finish * window.innerHeight}`,
    pin: true,
    anticipatePin: 1,
    onRefreshInit: fitTitles,
    onRefresh: self => {
      const target = heading.getBoundingClientRect()
      const lineHeight = upperLine.offsetHeight
      geometry.dockScale = target.width / bridgeTitle.offsetWidth
      geometry.dockX = target.left + target.width / 2 - stage.getBoundingClientRect().left - geometry.width / 2
      geometry.dockY = target.top - designShift + self.scroll() - self.end + target.height / 2 - geometry.height / 2
        + (bridgeTitle.offsetHeight - lineHeight) * geometry.dockScale / 2
      render(self.progress * finish)
    },
    onUpdate: self => render(self.progress * finish),
    onToggle: self => setScene(self.isActive),
  })
  const approach = () => Math.min(300, window.innerHeight * .37)
  const fade = (self: ScrollTrigger) => {
    const offset = self.scroll() - pin.start
    const time = offset * finish / (pin.end - pin.start)
    const amount = Math.min(1 + offset / approach(), (finish - time) / (finish - dock))
    const opacity = smooth(gsap.utils.clamp(0, 1, amount))
    setBackdrop(opacity)
    section.style.setProperty('--project-guide-opacity', String(1 - opacity))
  }
  ScrollTrigger.create({ start: () => pin.start - approach(), end: () => pin.end, onUpdate: fade, onRefresh: fade })

  function seek(page: number, immediate: boolean) {
    const time = galleryStart + gsap.utils.clamp(0, pageCount - 1, page) * pageLength
    // Land inside the gallery phase even when the browser rounds scroll to whole pixels.
    const target = Math.ceil(pin.start + (pin.end - pin.start) * time / finish)
    lenis.scrollTo(target, { immediate, duration: .65, force: immediate })
  }

  function onRequest(event: Event) {
    if (!(event instanceof CustomEvent) || typeof event.detail !== 'number') return
    event.preventDefault()
    seek(Math.round(event.detail / geometry.railWidth), false)
  }

  function onFocus(event: FocusEvent) {
    if (!(event.target instanceof HTMLElement) || !event.target.matches(':focus-visible')) return
    const item = event.target.closest<HTMLElement>('[data-project-item]')
    const index = item ? cards.indexOf(item) : -1
    const page = Math.floor(index / casesPerPage)
    if (index >= 0 && Math.abs(chapter.value - page) > .03) seek(page, true)
  }

  function onOpenGallery() {
    seek(0, true)
    ScrollTrigger.update()
    rail.focus({ preventScroll: true })
  }

  let restoreTimers: number[] = []
  function cancelRestore() {
    restoreTimers.forEach(timer => window.clearTimeout(timer))
    restoreTimers = []
  }

  function restoreProject() {
    cancelRestore()
    if (!window.location.hash.startsWith('#project-')) return
    const slug = window.location.hash.slice('#project-'.length)
    const index = cards.findIndex(card => card.dataset.projectSlug === slug)
    if (index < 0) return
    const page = Math.floor(index / casesPerPage)
    const land = () => {
      if (window.location.hash !== `#project-${slug}`) return
      // Other pinned sections can change the document height during the initial refresh.
      if (phase !== 'gallery' || visibleIndex !== page) {
        seek(page, true)
        ScrollTrigger.update()
      }
    }
    land()
    restoreTimers = [120, 400, 850].map(delay => window.setTimeout(land, delay))
  }

  openGallery.addEventListener('click', onOpenGallery)
  rail.addEventListener(projectScrollRequest, onRequest)
  rail.addEventListener('focusin', onFocus)
  root.addEventListener(projectReturnRequest, restoreProject)
  window.addEventListener('hashchange', restoreProject)
  window.addEventListener('wheel', cancelRestore, { passive: true })
  window.addEventListener('touchstart', cancelRestore, { passive: true })
  window.addEventListener('pointerdown', cancelRestore, { passive: true })
  window.addEventListener('keydown', cancelRestore)
  return () => {
    delete stage.dataset.scrollDriven
    delete stage.dataset.projectTitleReady
    delete stage.dataset.projectIndex
    delete stage.dataset.projectPage
    delete stage.dataset.projectPhase
    delete stage.dataset.designTitleSettled
    intro.style.removeProperty('--caption-offset')
    intro.style.removeProperty('transform')
    gallery.style.removeProperty('transform')
    gallery.style.removeProperty('opacity')
    title.style.removeProperty('transform')
    clearTitleLetters()
    words.forEach(word => word.style.removeProperty('transform'))
    designLetters.forEach(({ letter }) => {
      letter.style.removeProperty('transform')
      letter.style.removeProperty('opacity')
    })
    bridgeTitle.style.removeProperty('transform')
    bridgeTitle.style.removeProperty('opacity')
    heading.style.removeProperty('opacity')
    design.style.removeProperty('transform')
    design.style.removeProperty('opacity')
    section.style.removeProperty('--project-guide-opacity')
    setScene(false)
    intro.inert = false
    gallery.inert = false
    openGallery.removeEventListener('click', onOpenGallery)
    rail.removeEventListener(projectScrollRequest, onRequest)
    rail.removeEventListener('focusin', onFocus)
    root.removeEventListener(projectReturnRequest, restoreProject)
    window.removeEventListener('hashchange', restoreProject)
    window.removeEventListener('wheel', cancelRestore)
    window.removeEventListener('touchstart', cancelRestore)
    window.removeEventListener('pointerdown', cancelRestore)
    window.removeEventListener('keydown', cancelRestore)
    cancelRestore()
    setBackdrop(0)
  }
}
