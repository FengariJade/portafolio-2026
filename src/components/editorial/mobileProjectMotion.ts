import { gsap } from 'gsap'
import { addDesignTitleAccents, addProjectTitleAccents } from './projectTitleMotion'

export function mountMobileProjectMotion(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>('[data-project-scroll]')
  const intro = stage?.querySelector<HTMLElement>('[data-project-intro]')
  const bridge = stage?.querySelector<HTMLElement>('[data-design-bridge]')
  const rail = stage?.querySelector<HTMLElement>('[data-project-rail]')
  const enter = intro?.querySelector<HTMLButtonElement>('[data-project-enter]')
  if (!stage || !intro || !bridge || !rail || !enter) return

  stage.dataset.mobileProjectMotion = 'true'
  const title = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: { trigger: intro, start: 'top 92%', end: 'bottom 46%', scrub: .25 },
  })
    .fromTo(intro.querySelectorAll('[data-project-letter]'), {
      yPercent: 58, rotation: -7, opacity: 0,
    }, { yPercent: 0, rotation: 0, opacity: 1, stagger: .025, duration: .58 }, 0)
    .fromTo(intro.querySelector('[data-project-caption]'), { y: 18, opacity: 0 }, {
      y: 0, opacity: 1, duration: .55,
    }, .35)
  addProjectTitleAccents(title, intro, .05, 1.85, true)

  const design = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: { trigger: bridge, start: 'top 92%', end: 'bottom 58%', scrub: .25 },
  })
    .fromTo(bridge.querySelectorAll('[data-design-letter]'), {
      yPercent: 75, rotation: -10, opacity: 0,
    }, { yPercent: 0, rotation: 0, opacity: 1, duration: .58, stagger: .03 }, .1)
    .fromTo(bridge.querySelector('[data-design-solid]'), {
      x: -22, y: -24, scale: .45, rotation: -24, autoAlpha: 0,
    }, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: .55 }, .18)
    .to(bridge.querySelector('[data-design-solid]'), { y: -16, autoAlpha: 0, duration: .35 }, 1.22)
  addDesignTitleAccents(design, bridge, .15, 1.6, true)

  function openGallery() {
    rail!.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }
  enter.addEventListener('click', openGallery)

  return () => {
    enter.removeEventListener('click', openGallery)
    delete stage.dataset.mobileProjectMotion
  }
}
