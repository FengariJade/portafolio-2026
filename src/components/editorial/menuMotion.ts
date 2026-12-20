import { gsap } from 'gsap'

export function initMenu(root: HTMLElement) {
  const menu = root.querySelector<HTMLElement>('[data-corner-menu]')
  if (!menu) return
  const options = menu.querySelectorAll<HTMLElement>('[data-menu-option]')
  const icon = menu.querySelector('[data-menu-icon]')
  const entrance = gsap.timeline({ paused: true })
    .fromTo(options, {
      x: (_, option: HTMLElement) => menu.clientWidth / 2 - option.offsetLeft,
      y: (_, option: HTMLElement) => menu.clientHeight / 2 - option.offsetTop,
      scale: .18,
      autoAlpha: 0,
    }, {
      x: 0, y: 0, scale: 1, autoAlpha: 1,
      duration: .62, stagger: .055, ease: 'elastic.out(1, .62)',
    }, 0)
    .to(icon, { rotation: 135, duration: .36, ease: 'back.out(1.5)' }, 0)

  menu.dataset.menuMotion = 'true'
  if (menu.dataset.menuOpen === 'true') entrance.progress(1)
  const observer = new MutationObserver(() => {
    if (menu.dataset.menuOpen === 'true') {
      if (entrance.progress() === 0) entrance.invalidate()
      entrance.timeScale(1).play()
    } else {
      entrance.timeScale(1.7).reverse()
    }
  })
  observer.observe(menu, { attributes: true, attributeFilter: ['data-menu-open'] })
  return () => {
    observer.disconnect()
    entrance.revert()
    delete menu.dataset.menuMotion
  }
}
