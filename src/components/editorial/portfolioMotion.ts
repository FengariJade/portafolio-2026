import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { contactCloseRequest, portfolioHomeRequest, portfolioLayoutEvent, projectReturnRequest } from './portfolioMotionEvents'
import { mountProjectSequence } from './projectSequence'
import { mountKnowledgeWorkspace } from './knowledgeWorkspaceMotion'
import { mountHeroPortal, mountMobileHeroPortal } from './heroPortalMotion'
import { initMenu } from './menuMotion'
import { mountMobileProjectMotion } from './mobileProjectMotion'

function initHero(hero: HTMLElement, desktop: boolean, portal: boolean) {
  const lines = hero.querySelectorAll(portal ? '[data-hero-line]:not([data-portal-gap])' : '[data-hero-line]')
  const split = SplitText.create(lines, { type: 'lines', mask: 'lines' })
  const figure = hero.querySelector('[data-hero-figure]')
  const entry = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1 } })
  entry
    .from(figure, { clipPath: 'inset(0 0 100% 0)', opacity: .55 }, 0)
    .from(split.lines, { yPercent: 110, stagger: .08, duration: 1.2 }, .08)
    .from(hero.querySelectorAll('[data-hero-enter]'), { y: 18, opacity: 0, stagger: .08 }, .18)

  const prism = hero.querySelector('[data-prism-stage]')
  if (prism) entry.from(prism, { scale: 1.1, duration: 1.35 }, 0)
  if (portal) entry.from(hero.querySelector('[data-portal-gap]'), { opacity: 0, duration: .6, clearProps: 'opacity' }, .05)
  if (desktop && !portal && figure) {
    gsap.to(figure, { yPercent: -15, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
  }
  entry.call(() => split.revert(), [], '>')
  const caption = hero.querySelector('[data-hero-scroll-label]')
  const pulse = caption ? gsap.to(caption, {
    scale: 1.08, opacity: .52, duration: 1.15,
    ease: 'sine.inOut', repeat: -1, yoyo: true,
  }) : undefined
  const syncPulse = () => pulse?.paused(window.scrollY > 0)
  syncPulse()
  if (pulse) window.addEventListener('scroll', syncPulse, { passive: true })
  return () => {
    window.removeEventListener('scroll', syncPulse)
    split.revert()
  }
}

// Play on entry without removing triggers during a mid-page layout refresh.
const revealAction = 'play none none none'

function sectionEntry(section: HTMLElement) {
  const timeline = gsap.timeline({
    defaults: { duration: .7, ease: 'power3.out' },
    scrollTrigger: { trigger: section, start: 'top 86%', toggleActions: revealAction },
  })
  timeline
    .from(section.querySelector('[data-motion-number]'), { clipPath: 'inset(100% 0 0 0)', y: 28 }, 0)
    .fromTo(section, { '--guide-progress': 0 }, { '--guide-progress': 1 }, 0)
  const headings = section.querySelectorAll('[data-motion-heading]')
  const copy = section.querySelectorAll('[data-motion-copy]')
  if (headings.length) {
    timeline.fromTo(headings,
      { y: 28, clipPath: 'inset(105% -15% -35%)', opacity: .25 },
      { y: 0, clipPath: 'inset(-22% -15% -40%)', opacity: 1, duration: .82, stagger: .095, ease: 'expo.out', clearProps: 'transform,clipPath,opacity' },
      .05)
  }
  if (copy.length) timeline.from(copy, { y: 16, opacity: 0, stagger: .08, clearProps: 'transform,opacity' }, .24)
  return timeline
}

function initAbout(section: HTMLElement) {
  sectionEntry(section).from(section.querySelector('figure'), { y: 18, opacity: 0 }, .15)
}

function initTrajectory(section: HTMLElement) {
  sectionEntry(section)
  section.querySelectorAll<HTMLElement>('[data-motion-record]').forEach(record => {
    gsap.from(record, {
      y: 18, opacity: .26, duration: .65, ease: 'power3.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: record, start: 'top 92%', toggleActions: revealAction },
    })
  })
}

function initKnowledge(section: HTMLElement, animateWorkspace: boolean, compact: boolean) {
  const releaseWorkspace = animateWorkspace || compact ? mountKnowledgeWorkspace(section, compact) : undefined
  if (releaseWorkspace && !compact) return releaseWorkspace

  const content = compact ? section.querySelector<HTMLElement>('[data-workspace-content]') : section
  if (content) sectionEntry(content)
  section.querySelectorAll<HTMLElement>('[data-motion-skill-group]').forEach(group => {
    gsap.timeline({
      defaults: { duration: .58, ease: 'power3.out' },
      scrollTrigger: { trigger: group, start: 'top 88%', toggleActions: revealAction },
    })
      .from(group.querySelector('h3'), { x: -13, opacity: .3, clearProps: 'transform,opacity' }, 0)
      .from(group.querySelectorAll('[data-motion-skill]'), {
        y: compact ? 12 : 19, opacity: .18, clipPath: 'inset(0 0 70% 0)', stagger: .045,
        clearProps: 'transform,opacity,clipPath',
      }, .07)
  })
  return releaseWorkspace
}

const cardEntrances = [
  { x: 34, y: 25, rotation: -2.5, scale: .98 },
  { x: -16, y: -38, rotation: 2.8, scale: .96 },
  { x: 39, y: 3, rotation: 3.5, scale: .94 },
  { x: 18, y: -34, rotation: -3, scale: 1.03 },
  { x: -24, y: 29, rotation: 2, scale: .97 },
  { x: 30, y: -18, rotation: -3.4, scale: .95 },
  { x: 14, y: 38, rotation: 2.6, scale: .97 },
  { x: -20, y: -28, rotation: -2, scale: 1.035 },
  { x: 40, y: 18, rotation: 3.3, scale: .95 },
]

function initDesignGallery(design: HTMLElement, compact: boolean) {
  const entrances = new Map<Element, gsap.core.Timeline>()
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      entrances.get(entry.target)?.play()
      observer.unobserve(entry.target)
    })
  }, { rootMargin: '0px 0px -5% 0px' })

  design.querySelectorAll<HTMLElement>('[data-design-card]').forEach((card, index) => {
    const fromLeft = index % 2 === 0
    const entrance = gsap.timeline({
      defaults: { duration: .74, ease: 'power3.out' },
      paused: true,
    })
      .from(card.querySelector('[data-design-image]'), {
        clipPath: compact ? 'inset(0 0 84% 0)' : fromLeft ? 'inset(0 72% 0 0)' : 'inset(0 0 0 72%)',
        opacity: compact ? 1 : .45, clearProps: 'clipPath,opacity',
      })
      .from(card.querySelector('[data-design-orbit]'), {
        xPercent: (fromLeft ? 1 : -1) * (compact ? 16 : 34), scale: .74, opacity: 0, clearProps: 'transform,opacity',
      }, .08)
      .from(card.querySelector('[data-design-caption]'), {
        y: 16, opacity: .5, duration: .55, clearProps: 'transform,opacity',
      }, .15)
    entrances.set(card, entrance)
    observer.observe(card)
  })
  return () => observer.disconnect()
}

function initCardFlips(rail: HTMLElement) {
  const flips = new Map<HTMLElement, ReturnType<typeof gsap.quickTo>>()
  const observer = new MutationObserver(records => {
    records.forEach(({ target }) => {
      if (!(target instanceof HTMLElement)) return
      flips.get(target)?.(target.dataset.caseFlipped === 'true' ? 180 : 0)
    })
  })
  rail.querySelectorAll<HTMLElement>('[data-case-flipped]').forEach(card => {
    const surface = card.querySelector<HTMLElement>('[data-case-flip]')
    if (!surface) return
    gsap.set(surface, { rotationY: card.dataset.caseFlipped === 'true' ? 180 : 0 })
    flips.set(card, gsap.quickTo(surface, 'rotationY', { duration: .68, ease: 'power3.inOut' }))
    observer.observe(card, { attributes: true, attributeFilter: ['data-case-flipped'] })
  })
  return () => observer.disconnect()
}

function initProjects(root: HTMLElement, section: HTMLElement, compact: boolean, lenis?: Lenis) {
  const rail = section.querySelector<HTMLElement>('#project-track')
  if (!rail) return
  sectionEntry(section)
  const releaseFlips = initCardFlips(rail)
  const releaseSequence = lenis && mountProjectSequence(root, section, rail, lenis)
  const releaseMobile = compact ? mountMobileProjectMotion(section) : undefined

  gsap.fromTo(section.querySelector('[data-motion-progress]'), { scaleX: .08 }, {
    scaleX: 1, ease: 'none', scrollTrigger: {
      scroller: rail, horizontal: true, start: 0, end: () => rail.scrollWidth - rail.clientWidth, scrub: true,
    },
  })

  const design = section.querySelector<HTMLElement>('#design')
  const releaseDesign = design && initDesignGallery(design, compact)
  if (releaseSequence) return () => {
    releaseFlips()
    releaseDesign?.()
    releaseSequence()
  }

  const previews = new Map(
    Array.from(rail.querySelectorAll<HTMLElement>('[data-project-item]')).flatMap((item, index) => {
      const card = item.querySelector('[data-motion-case]')
      if (!card) return []
      const entrance = gsap.timeline({ paused: true })
        .fromTo(card, compact ? { y: 16, scale: .98, opacity: .82 } : { ...cardEntrances[index % cardEntrances.length], opacity: .64 }, {
          x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: .66 + (index % 3) * .075,
          ease: 'power3.out', immediateRender: false, clearProps: 'transform,opacity',
        }, 0)
        .fromTo(card.querySelector('[data-motion-card-title]'), { y: 8, opacity: .65 }, { y: 0, opacity: 1, duration: .48, ease: 'power3.out', immediateRender: false }, .1)
        .fromTo(card.querySelector('[data-window-sweep]'), { xPercent: -96, opacity: .34 }, { xPercent: 100, opacity: 0, duration: .85, ease: 'power2.out', immediateRender: false }, .04)
      if (compact) entrance
        .fromTo(card.querySelector('[data-case-frame]'), { clipPath: index % 2 ? 'inset(0 16% 0 0)' : 'inset(0 0 0 16%)' }, {
          clipPath: 'inset(0 0 0 0)', duration: .56, ease: 'power2.out', immediateRender: false, clearProps: 'clipPath',
        }, 0)
        .fromTo(card.querySelector('[data-motif-figure]'), { y: -10, rotation: index % 2 ? 20 : -20, scale: .78, opacity: .45 }, {
          y: 0, rotation: 0, scale: 1, opacity: 1, duration: .6, ease: 'back.out(1.35)', immediateRender: false, clearProps: 'transform,opacity',
        }, .08)
        .fromTo(card.querySelector('[data-case-geometry]'), { rotation: 25, opacity: 0 }, {
          rotation: 0, opacity: .65, duration: .55, immediateRender: false, clearProps: 'transform,opacity',
        }, .17)
        .fromTo(item.querySelector('[data-case-trail]'), { y: -4, opacity: .2 }, {
          y: 0, opacity: 1, duration: .5, immediateRender: false, clearProps: 'transform,opacity',
        }, .22)
      return [[item, {
        highlight: gsap.quickTo(card.querySelector('[data-motion-case-highlight]'), 'scaleX', { duration: .46, ease: 'power3.out' }),
        reveal: entrance,
      }] as const]
    }),
  )
  const inFrame = new Set<HTMLElement>()
  const revealed = new WeakSet<HTMLElement>()
  let railVisible = false

  function reveal(item: HTMLElement) {
    if (!railVisible || revealed.has(item)) return
    revealed.add(item)
    previews.get(item)?.reveal.restart()
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const item = entry.target as HTMLElement
      previews.get(item)?.highlight(entry.intersectionRatio >= .79 ? 1 : 0)
      if (entry.intersectionRatio >= .28) {
        inFrame.add(item)
        reveal(item)
      } else {
        inFrame.delete(item)
        if (compact) revealed.delete(item)
      }
    })
  }, { root: rail, threshold: [.28, .79] })
  previews.forEach((_, item) => observer.observe(item))
  const railObserver = new IntersectionObserver(([entry]) => {
    railVisible = entry.intersectionRatio >= .2
    if (railVisible) inFrame.forEach(reveal)
  }, { threshold: .2 })
  railObserver.observe(rail)

  return () => {
    releaseFlips()
    releaseDesign?.()
    releaseMobile?.()
    observer.disconnect()
    railObserver.disconnect()
  }
}

function initFooter(section: HTMLElement) {
  sectionEntry(section)
  const wordmark = section.querySelector<HTMLElement>('[data-motion-wordmark]')
  if (wordmark) {
    gsap.from(wordmark, {
      yPercent: 20, opacity: 0, duration: .9, ease: 'expo.out',
      scrollTrigger: { trigger: wordmark, start: 'top 97%', toggleActions: revealAction },
    })
  }
}

function initAtmosphere(root: HTMLElement) {
  const layers = gsap.utils.toArray<HTMLElement>('[data-motion-iris], [data-motion-orchid]', root)
  const fades = layers.map(layer => gsap.quickTo(layer, 'opacity', { duration: .58, ease: 'power2.out' }))
  const bands = [
    { id: '#about', opacities: [0, 0] },
    { id: '#trajectory', opacities: [1, 0] },
    { id: '#skills', opacities: [0, 1] },
    { id: '#projects', opacities: [0, 0] },
  ]
  bands.forEach(({ id, opacities }, index) => {
    const blend = (values: number[]) => fades.forEach((fade, layer) => fade(values[layer]))
    ScrollTrigger.create({
      trigger: root.querySelector(id), start: 'top 56%',
      onEnter: () => blend(opacities),
      onLeaveBack: () => blend(bands[index - 1]?.opacities ?? [0, 0]),
    })
  })
}

function initContactDialog(root: HTMLElement, lenis?: Lenis) {
  const dialog = root.querySelector<HTMLDialogElement>('[data-contact-dialog]')
  if (!dialog) return
  let closing = false
  const entry = gsap.timeline({
    paused: true,
    defaults: { ease: 'power3.out' },
    onReverseComplete: () => {
      if (closing && dialog.open) dialog.close()
    },
  })
    .fromTo(dialog, { y: 26, scale: .94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .48 }, 0)
    .fromTo(dialog, { '--contact-backdrop-opacity': 0 }, { '--contact-backdrop-opacity': 1, duration: .38 }, 0)
    .fromTo(dialog.querySelectorAll('h2, [data-contact-intro], form, li'),
      { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: .045, duration: .36 }, .10)

  function syncDialog() {
    closing = false
    if (dialog?.open) {
      lenis?.stop()
      entry.timeScale(1).restart()
    } else {
      entry.pause(0, true)
      lenis?.start()
    }
  }

  function animateClose(event: Event) {
    if (!dialog?.open) return
    event.preventDefault()
    if (closing) return
    closing = true
    // Keep the native dialog and its focus trap active until the exit finishes.
    if (entry.progress() === 0) dialog.close()
    else entry.timeScale(1.65).reverse()
  }

  const observer = new MutationObserver(syncDialog)
  observer.observe(dialog, { attributes: true, attributeFilter: ['open'] })
  dialog.addEventListener(contactCloseRequest, animateClose)
  if (dialog.open) syncDialog()
  return () => {
    observer.disconnect()
    dialog.removeEventListener(contactCloseRequest, animateClose)
    if (closing && dialog.open) dialog.close()
  }
}

function initPointer(root: HTMLElement) {
  const dot = root.querySelector('[data-motion-pointer]')
  if (!dot) return
  const x = gsap.quickTo(dot, 'x', { duration: .25 })
  const y = gsap.quickTo(dot, 'y', { duration: .25 })
  const opacity = gsap.quickTo(dot, 'opacity', { duration: .18 })
  const size = gsap.quickTo(dot, 'scale', { duration: .24 })
  const events = new AbortController()
  const signal = events.signal
  let interactive = false
  let visible = false

  function hide() {
    visible = false
    opacity(0)
  }

  root.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') {
      if (visible) hide()
      return
    }
    if (!visible) {
      visible = true
      x(event.clientX, event.clientX)
      y(event.clientY, event.clientY)
      opacity(1)
    } else {
      x(event.clientX)
      y(event.clientY)
    }
    const next = Boolean((event.target as Element).closest('a, button, input, textarea, summary'))
    if (next !== interactive) {
      interactive = next
      size(interactive ? 2.2 : 1)
    }
  }, { signal, passive: true })
  root.addEventListener('pointerleave', hide, { signal })
  window.addEventListener('blur', hide, { signal })
  window.addEventListener('scroll', hide, { signal, passive: true })

  root.querySelectorAll<HTMLElement>('[data-magnetic]').forEach(surface => {
    const moveX = gsap.quickTo(surface, 'x', { duration: .4 })
    const moveY = gsap.quickTo(surface, 'y', { duration: .4 })
    let rect: DOMRect | undefined
    surface.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return
      rect = surface.getBoundingClientRect()
    }, { signal })
    surface.addEventListener('pointermove', event => {
      if (!rect || event.pointerType !== 'mouse') return
      moveX((event.clientX - rect.left - rect.width / 2) * .13)
      moveY((event.clientY - rect.top - rect.height / 2) * .13)
    }, { signal, passive: true })
    surface.addEventListener('pointerleave', () => {
      if (!rect) return
      rect = undefined
      moveX(0)
      moveY(0)
    }, { signal })
  })
  return () => events.abort()
}

function initPrism(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-prism-stage]')
  if (!stage) return
  let release: (() => void) | undefined
  let disposed = false
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return
    observer.disconnect()
    void import('./prismScene').then(({ mountPrism }) => {
      if (!disposed) release = mountPrism(stage)
    }).catch(() => {
      // The SVG remains visible if 3D rendering is unavailable.
    })
  })
  observer.observe(stage)
  return () => {
    disposed = true
    observer.disconnect()
    release?.()
  }
}

export function startPortfolioMotion(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger, SplitText)
  const media = gsap.matchMedia()
  media.add({
    desktop: '(min-width: 768px)',
    mobile: '(max-width: 767px)',
    heroPortal: '(min-width: 1000px) and (min-height: 640px)',
    knowledgePin: '(min-width: 900px) and (min-height: 620px)',
    projectPin: '(min-width: 768px) and (min-height: 560px)',
    pointer: '(hover: hover) and (pointer: fine)',
  }, context => {
    const desktop = Boolean(context.conditions?.desktop)
    const compact = Boolean(context.conditions?.mobile)
    const workspace = Boolean(context.conditions?.knowledgePin)
    const pointer = desktop && Boolean(context.conditions?.pointer)
    const cleanups: Array<(() => void) | undefined> = []
    const lenis = desktop ? new Lenis({ lerp: .12, autoRaf: false, stopInertiaOnNavigate: true }) : undefined
    if (lenis) {
      const goHome = (event: Event) => {
        event.preventDefault()
        lenis.scrollTo(0, { immediate: true, force: true })
      }
      root.addEventListener(portfolioHomeRequest, goHome)
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (seconds: number) => lenis.raf(seconds * 1000)
      gsap.ticker.add(tick)
      cleanups.push(() => {
        root.removeEventListener(portfolioHomeRequest, goHome)
        gsap.ticker.remove(tick)
        lenis.destroy()
      })
    }
    cleanups.push(initPrism(root))
    const hero = root.querySelector<HTMLElement>('#intro')
    const about = root.querySelector<HTMLElement>('#about')
    const portal = context.conditions?.heroPortal && hero && about ? mountHeroPortal(root, hero, about) : undefined
    if (portal) cleanups.push(portal)
    if (hero) cleanups.push(initHero(hero, desktop, Boolean(portal)))
    if (compact && hero && about) cleanups.push(mountMobileHeroPortal(root, hero, about))

    const sections = {
      about: (section: HTMLElement) => { if (!portal) initAbout(section) },
      trajectory: initTrajectory,
      skills: (section: HTMLElement) => initKnowledge(section, workspace, compact),
      projects: (section: HTMLElement) => initProjects(root, section, compact, context.conditions?.projectPin ? lenis : undefined),
      contact: initFooter,
    }
    for (const [id, init] of Object.entries(sections)) {
      const section = root.querySelector<HTMLElement>(`#${id}`)
      const cleanup = section && init(section)
      if (typeof cleanup === 'function') cleanups.push(cleanup)
    }
    initAtmosphere(root)
    cleanups.push(initMenu(root), initContactDialog(root, lenis))

    if (pointer) cleanups.push(initPointer(root))

    root.dataset.motionReady = 'true'
    const refresh = () => ScrollTrigger.refresh()
    root.addEventListener(portfolioLayoutEvent, refresh)
    ScrollTrigger.refresh()
    const restoreFrame = requestAnimationFrame(() => root.dispatchEvent(new Event(projectReturnRequest)))
    return () => {
      cancelAnimationFrame(restoreFrame)
      delete root.dataset.motionReady
      root.removeEventListener(portfolioLayoutEvent, refresh)
      cleanups.reverse().forEach(cleanup => cleanup?.())
    }
  }, root)
  return () => media.revert()
}
