import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function mountCaseStudyMotion(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger)
  const media = gsap.matchMedia()

  media.add({
    all: 'all',
    compact: '(max-width: 740px)',
  }, context => {
    const compact = Boolean(context.conditions?.compact)
    const entries: { element: HTMLElement; timeline: gsap.core.Timeline }[] = []

    function reveal(element: HTMLElement, start = 'top 86%') {
      const timeline = gsap.timeline({
        defaults: { duration: .72, ease: 'power3.out' },
        scrollTrigger: { trigger: element, start, once: true },
      })
      entries.push({ element, timeline })
      return timeline
    }

    function drawRule(timeline: gsap.core.Timeline, section: HTMLElement) {
      timeline.fromTo(section, { '--case-rule-progress': 0 }, {
        '--case-rule-progress': 1, duration: .96, ease: 'power2.inOut',
      }, 0)
    }

    function raiseHeading(timeline: gsap.core.Timeline, heading: HTMLElement, position: number) {
      timeline.fromTo(heading, {
        y: compact ? 20 : 35, clipPath: 'inset(100% -12% -12% -12%)', opacity: .3,
      }, {
        y: 0, clipPath: 'inset(-12% -12% -12% -12%)', opacity: 1,
        duration: .88, ease: 'expo.out', clearProps: 'transform,clipPath,opacity',
      }, position)
    }

    const intro = root.querySelector<HTMLElement>('[data-case-intro]')
    if (intro) {
      const timeline = reveal(intro, 'top 98%')
      timeline
        .fromTo(intro.querySelector('[data-case-kicker]'), { x: compact ? -10 : -26, opacity: 0 }, {
          x: 0, opacity: 1, duration: .52, clearProps: 'transform,opacity',
        }, 0)
        .fromTo(intro.querySelectorAll('[data-case-title-word]'), {
          yPercent: 112, rotation: -5, opacity: .5,
        }, {
          yPercent: 0, rotation: 0, opacity: 1, stagger: .075, duration: .92,
          ease: 'expo.out', clearProps: 'transform,opacity',
        }, .07)
        .fromTo(intro.querySelector('[data-case-intro-copy]'), { y: 22, opacity: 0 }, {
          y: 0, opacity: 1, clearProps: 'transform,opacity',
        }, .24)
        .fromTo(intro.querySelectorAll('[data-case-tech]'), { y: 13, scale: .88, opacity: 0 }, {
          y: 0, scale: 1, opacity: 1, duration: .48, stagger: .055,
          ease: 'back.out(1.35)', clearProps: 'transform,opacity',
        }, .38)
    }

    const presentation = root.querySelector<HTMLElement>('[data-case-presentation]')
    if (presentation) {
      const timeline = reveal(presentation, 'top 92%')
      if (!compact) timeline.fromTo(presentation.querySelector('[data-case-device-art]'), {
          clipPath: 'inset(9% 18% 9% 18% round 24px)', opacity: .15,
        }, {
          clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1,
          duration: .86, ease: 'power3.inOut', clearProps: 'clipPath,opacity',
        }, 0)
      timeline.fromTo(presentation.querySelector('[data-case-desktop]'), {
          xPercent: compact ? 0 : -12, yPercent: compact ? 9 : 12, rotation: compact ? 0 : -4,
          rotationY: compact ? 0 : -12, scale: compact ? .98 : .89, opacity: 0,
        }, {
          xPercent: 0, yPercent: 0, rotation: 0, rotationY: 0, scale: 1, opacity: 1,
          duration: compact ? .72 : .96, ease: 'expo.out', clearProps: 'transform,opacity',
        }, .09)
        .fromTo(presentation.querySelector('[data-case-phone]'), {
          xPercent: compact ? 10 : 38, yPercent: compact ? 18 : 28, rotation: compact ? 5 : 14, scale: compact ? .92 : .78, opacity: 0,
        }, {
          xPercent: 0, yPercent: 0, rotation: 0, scale: 1, opacity: 1,
          duration: compact ? .76 : .94, ease: 'back.out(1.35)', clearProps: 'transform,opacity',
        }, .27)
        .fromTo(presentation.querySelector('[data-case-device-caption]'), { y: 12, opacity: 0 }, {
          y: 0, opacity: 1, duration: .58, clearProps: 'transform,opacity',
        }, .58)

      const drift = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: presentation, start: 'top bottom', end: 'bottom top', scrub: .65 },
      })
      drift
        .fromTo(presentation.querySelector('[data-case-device-glow]'), { xPercent: -8, yPercent: -12, scale: .88 }, {
          xPercent: 14, yPercent: 20, scale: 1.18, duration: 1,
        }, 0)
        .fromTo(presentation.querySelector('[data-case-desktop-drift]'), { yPercent: -2 }, {
          yPercent: compact ? 2 : 5, duration: 1,
        }, 0)
        .fromTo(presentation.querySelector('[data-case-phone-drift]'), { yPercent: compact ? 3 : 7 }, {
          yPercent: compact ? -3 : -10, duration: 1,
        }, 0)
    }

    root.querySelectorAll<HTMLElement>('[data-case-section]').forEach(section => {
      const timeline = reveal(section)
      drawRule(timeline, section)
      const kicker = section.querySelector<HTMLElement>('[data-case-kicker]')
      if (kicker) timeline.fromTo(kicker, { x: compact ? -8 : -18, opacity: 0 }, {
        x: 0, opacity: 1, duration: .5, clearProps: 'transform,opacity',
      }, 0)
      const heading = section.querySelector<HTMLElement>('[data-case-heading]')
      if (heading) raiseHeading(timeline, heading, .08)
      const copy = section.querySelectorAll('[data-case-copy]')
      if (copy.length) timeline.fromTo(copy, { y: 26, opacity: 0 }, {
        y: 0, opacity: 1, stagger: .14, clearProps: 'transform,opacity',
      }, .28)
    })

    root.querySelectorAll<HTMLElement>('[data-case-feature]').forEach((feature, index) => {
      const fromLeft = index % 2 === 0
      const timeline = reveal(feature, 'top 92%')
      timeline
        .fromTo(feature, {
          clipPath: compact ? 'inset(0 0 85% 0)' : fromLeft ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)', opacity: compact ? .65 : .25,
        }, {
          clipPath: 'inset(0 0 0 0)', opacity: 1, duration: .75,
          ease: 'power3.inOut', clearProps: 'clipPath,opacity',
        }, compact ? 0 : index % 2 * .1)
        .fromTo(feature.querySelector('[data-case-feature-mark]'), {
          rotation: -55, scale: .2, opacity: 0,
        }, {
          rotation: 45, scale: 1, opacity: 1, duration: .64,
          ease: 'back.out(1.8)', clearProps: 'transform,opacity',
        }, .2)
        .fromTo(feature.querySelectorAll('h3, p'), { x: compact ? 0 : fromLeft ? -18 : 18, y: 9, opacity: 0 }, {
          x: 0, y: 0, opacity: 1, stagger: .085, clearProps: 'transform,opacity',
        }, .28)
    })

    root.querySelectorAll<HTMLElement>('[data-case-gallery]').forEach(gallery => {
      const timeline = reveal(gallery, 'top 88%')
      drawRule(timeline, gallery)
      timeline.fromTo(gallery.querySelector('[data-case-gallery-bar]'), { y: 16, opacity: 0 }, {
        y: 0, opacity: 1, duration: .58, clearProps: 'transform,opacity',
      }, .04)

      const stage = gallery.querySelector<HTMLElement>('[data-case-viewer-stage]')
      const mask = stage?.querySelector<HTMLElement>('[data-case-viewer-mask]')
      if (stage && mask) reveal(stage, 'top 105%').fromTo(mask, {
        yPercent: 0, autoAlpha: 1,
      }, {
        yPercent: 100, autoAlpha: 1, duration: compact ? .8 : 1.05, ease: 'power2.inOut',
      }, 0)
    })

    root.querySelectorAll<HTMLElement>('[data-case-story-item]').forEach((item, index) => {
      const timeline = reveal(item, 'top 92%')
      timeline
        .fromTo(item.querySelector('h3'), { x: compact ? 0 : index % 2 ? 24 : -24, y: compact ? 8 : 0, opacity: 0 }, {
          x: 0, y: 0, opacity: 1, duration: .56, clearProps: 'transform,opacity',
        }, 0)
        .fromTo(item.querySelector('p'), { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, clearProps: 'transform,opacity',
        }, .09)
    })

    const demo = root.querySelector<HTMLElement>('[data-case-demo]')
    if (demo) reveal(demo, 'top 92%').fromTo(demo, {
      y: 25, clipPath: 'inset(0 100% 0 0)', opacity: .3,
    }, {
      y: 0, clipPath: 'inset(0 0 0 0)', opacity: 1, duration: .82,
      ease: 'power3.inOut', clearProps: 'transform,clipPath,opacity',
    })

    const navigation = root.querySelector<HTMLElement>('[data-case-navigation]')
    if (navigation) {
      const timeline = reveal(navigation, 'top 96%')
      drawRule(timeline, navigation)
      timeline
        .fromTo(navigation.querySelectorAll('a'), {
          x: (index: number) => compact ? 0 : index % 2 ? 28 : -28, y: compact ? 12 : 0, opacity: 0,
        }, {
          x: 0, y: 0, opacity: 1, stagger: .09, clearProps: 'transform,opacity',
        }, .08)
        .fromTo(root.querySelector('[data-case-return]'), { y: 12, opacity: 0 }, {
          y: 0, opacity: 1, duration: .5, clearProps: 'transform,opacity',
        }, .28)
    }

    const progress = root.querySelector('[data-case-scroll-progress]')
    if (progress) gsap.fromTo(progress, { scaleX: 0 }, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: .3 },
    })

    function revealFocused(event: FocusEvent) {
      if (!(event.target instanceof HTMLElement)) return
      for (const { element, timeline } of entries) {
        if (element.contains(event.target) && timeline.progress() < 1) timeline.progress(1)
      }
    }
    root.addEventListener('focusin', revealFocused)

    let refreshTimer: ReturnType<typeof setTimeout>
    let disposed = false
    const refresh = () => {
      clearTimeout(refreshTimer)
      refreshTimer = setTimeout(() => { if (!disposed) ScrollTrigger.refresh() }, 140)
    }
    const resize = new ResizeObserver(refresh)
    resize.observe(root)
    void document.fonts?.ready.then(() => { if (!disposed) refresh() })
    return () => {
      disposed = true
      clearTimeout(refreshTimer)
      resize.disconnect()
      root.removeEventListener('focusin', revealFocused)
    }
  }, root)

  return () => media.revert()
}
