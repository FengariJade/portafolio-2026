import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

function frameScene(composition: HTMLElement, word: HTMLElement, section: HTMLElement) {
  const bounds = composition.getBoundingClientRect()
  const wordBounds = word.getBoundingClientRect()
  let gapX = wordBounds.left + wordBounds.width * .33 - bounds.left
  let gapY = wordBounds.top + wordBounds.height * .5 - bounds.top
  const pair = word.dataset.portalGap
  const walker = document.createTreeWalker(word, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node && pair; node = walker.nextNode()) {
    const index = node.textContent?.indexOf(pair) ?? -1
    if (index < 0) continue
    const range = document.createRange()
    range.setStart(node, index)
    range.setEnd(node, index + 1)
    const left = range.getBoundingClientRect()
    range.setStart(node, index + 1)
    range.setEnd(node, index + 2)
    const right = range.getBoundingClientRect()
    gapX = (left.right + right.left) / 2 - bounds.left
    gapY = right.top + right.height * .56 - bounds.top
    break
  }
  return { x: bounds.left, y: bounds.top - section.getBoundingClientRect().top, gapX, gapY }
}

type SceneFrame = ReturnType<typeof frameScene>
const ease = gsap.parseEase('sine.inOut')
const interpolate = gsap.utils.interpolate

function blend(start: number, end: number, progress: number) {
  return ease(gsap.utils.clamp(0, 1, (progress - start) / (end - start)))
}

export function mountHeroPortal(root: HTMLElement, hero: HTMLElement, about: HTMLElement) {
  const portal = root.querySelector<HTMLElement>('[data-hero-portal]')
  const field = portal?.querySelector<HTMLElement>('[data-portal-field]')
  const outgoing = hero.querySelector<HTMLElement>('[data-hero-composition]')
  const incoming = about.querySelector<HTMLElement>('[data-about-content]')
  const exit = hero.querySelector<HTMLElement>('[data-portal-gap]')
  const controls = hero.querySelector<HTMLElement>('[data-portal-controls]')
  const entry = about.querySelector<HTMLElement>('[data-portal-gap]')
  if (!portal || !field || !outgoing || !incoming || !exit || !entry) return

  hero.dataset.portalSource = ''
  about.dataset.portalDestination = ''
  const fit = () => about.style.setProperty('--portal-frame', `${hero.offsetHeight}px`)
  fit()
  let exitFrame: SceneFrame | undefined
  let entryFrame: SceneFrame | undefined
  let centerX = 0
  let centerY = 0
  let aboutHeight = 0

  function paint(layer: HTMLElement, frame: SceneFrame, amount: number, naturalY: number) {
    const scale = 16 ** amount
    const x = interpolate(frame.x + frame.gapX, centerX, amount) - frame.x - frame.gapX * scale
    const y = interpolate(frame.y + frame.gapY, centerY, amount) - frame.y - frame.gapY * scale - naturalY
    layer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`
  }

  function render(trigger: ScrollTrigger) {
    if (!portal || !field || !outgoing || !incoming || !exitFrame || !entryFrame) return
    const scroll = trigger.scroll()
    const progress = scroll <= 0 ? 0 : trigger.progress
    const active = progress > 0 && progress < 1
    portal.toggleAttribute('data-portal-active', active)
    hero.toggleAttribute('data-portal-running', active)
    about.toggleAttribute('data-portal-running', active)
    const exitAlpha = 1 - blend(.34, .54, progress)
    const entryAlpha = blend(.45, .68, progress)
    if (controls) controls.inert = progress > .18
    hero.style.setProperty('--portal-guide', `${(1 - blend(.06, .42, progress)) * 100}%`)
    about.style.setProperty('--portal-guide', String(blend(.88, .99, progress)))
    outgoing.style.opacity = String(exitAlpha)
    incoming.style.opacity = String(entryAlpha)
    if (!active) {
      outgoing.style.removeProperty('transform')
      incoming.style.removeProperty('transform')
      return
    }

    const remaining = Math.max(0, trigger.end - scroll)
    const viewportHeight = centerY * 2
    // Keep the zoom in the viewport while the real destination moves into normal flow.
    about.style.setProperty('--portal-cut-top', `${-remaining}px`)
    about.style.setProperty('--portal-cut-bottom', `${remaining + aboutHeight - viewportHeight}px`)
    field.style.opacity = String(Math.min(blend(.08, .47, progress), 1 - blend(.53, .92, progress)))
    if (exitAlpha) paint(outgoing, exitFrame, blend(0, .49, progress), 0)
    else outgoing.style.removeProperty('transform')
    if (entryAlpha) paint(incoming, entryFrame, 1 - blend(.45, 1, progress), remaining)
    else incoming.style.removeProperty('transform')
  }

  const pin = ScrollTrigger.create({
    trigger: hero,
    start: 'top top',
    end: () => `+=${Math.max(860, window.innerHeight * 1.16)}`,
    pin: true,
    anticipatePin: 1,
    onRefreshInit: fit,
    onRefresh: self => {
      outgoing.style.removeProperty('transform')
      incoming.style.removeProperty('transform')
      centerX = portal.clientWidth / 2
      centerY = portal.clientHeight / 2
      aboutHeight = about.offsetHeight
      hero.style.setProperty('--portal-cut-bottom', `${hero.offsetHeight - centerY * 2}px`)
      exitFrame = frameScene(outgoing, exit, hero)
      entryFrame = frameScene(incoming, entry, about)
      render(self)
    },
    onUpdate: render,
  })

  return () => {
    pin.kill()
    delete hero.dataset.portalSource
    delete about.dataset.portalDestination
    portal.removeAttribute('data-portal-active')
    for (const section of [hero, about]) {
      section.removeAttribute('data-portal-running')
      for (const key of ['--portal-frame', '--portal-guide', '--portal-cut-top', '--portal-cut-bottom']) {
        section.style.removeProperty(key)
      }
    }
    for (const layer of [outgoing, incoming]) {
      layer.style.removeProperty('transform')
      layer.style.removeProperty('opacity')
    }
    if (controls) controls.inert = false
    field.style.removeProperty('opacity')
  }
}

export function mountMobileHeroPortal(root: HTMLElement, hero: HTMLElement, about: HTMLElement) {
  const portal = root.querySelector<HTMLElement>('[data-hero-portal]')
  const field = portal?.querySelector<HTMLElement>('[data-portal-field]')
  const composition = hero.querySelector<HTMLElement>('[data-hero-composition]')
  const incoming = about.querySelector<HTMLElement>('[data-about-content]')
  const figure = hero.querySelector<HTMLElement>('[data-hero-figure]')
  if (!portal || !field || !composition || !incoming || !figure) return

  const prism = figure.querySelector('[data-prism-fallback]')
  if (prism) gsap.fromTo(prism, { rotation: -7, svgOrigin: '320 320' }, {
    rotation: 12, ease: 'none',
    scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: .35 },
  })
  const transition = gsap.timeline({
    defaults: { ease: 'sine.inOut' },
    scrollTrigger: { trigger: hero, start: 'bottom 95%', end: 'bottom 22%', scrub: .25 },
  })
    .fromTo(composition, { scale: 1, opacity: 1 }, { scale: 1.06, opacity: .72, duration: 1 }, 0)
    .fromTo(figure, { y: 0 }, { y: -22, duration: 1 }, 0)
    .fromTo(portal, { autoAlpha: 0 }, { autoAlpha: 1, duration: .45 }, 0)
    .to(field, { opacity: .65, duration: .45 }, 0)
    .to(field, { opacity: 0, duration: .55 }, .45)
    .to(portal, { autoAlpha: 0, duration: .55 }, .45)
    .fromTo(incoming, { y: 32, scale: .97, opacity: .6 }, { y: 0, scale: 1, opacity: 1, duration: .72 }, .28)

  return () => transition.revert()
}
