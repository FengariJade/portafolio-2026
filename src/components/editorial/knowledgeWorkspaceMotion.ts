import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function mountKnowledgeWorkspace(section: HTMLElement, compact = false) {
  const stage = section.querySelector<HTMLElement>('[data-workspace-stage]')
  const content = section.querySelector('[data-workspace-content]')
  if (!stage || !content) return

  const heading = stage.querySelector('[data-workspace-heading]')
  const mouth = stage.querySelector<HTMLElement>('[data-workspace-drop]')
  const sheet = stage.querySelector('[data-folder-sheet]')
  const folders = stage.querySelectorAll('[data-workspace-folder]')
  const tools = Array.from(stage.querySelectorAll<HTMLElement>('[data-workspace-tool]'))
  if (!heading || !mouth || !sheet || !folders.length || !tools.length) return

  stage.dataset.workspace = 'idle'
  if (compact) stage.dataset.workspaceCompact = 'true'
  const first = compact ? .98 : .66
  const cadence = .12
  const flight = .39
  const close = first + (tools.length - 1) * cadence + flight + .24
  const sequence = gsap.timeline({ paused: true })
    .to(heading, { opacity: 0, filter: 'blur(11px)', scale: .94, y: -24, duration: .54, ease: 'power2.inOut' }, compact ? .25 : 0)
    .fromTo(folders, { y: 62, scale: .68, rotation: -6, autoAlpha: 0 }, {
      y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: .62, ease: 'back.out(1.5)',
    }, compact ? .52 : .24)

  tools.forEach((tool, index) => {
    const start = first + index * cadence
    const direction = index % 2 ? -1 : 1
    const dx = () => mouth.offsetLeft - tool.offsetLeft - (tool.parentElement?.offsetLeft ?? 0) - (compact ? tool.offsetWidth / 2 : 0)
    const dy = () => mouth.offsetTop - tool.offsetTop - (compact ? (tool.parentElement?.offsetTop ?? 0) + tool.offsetHeight / 2 : 0)
    sequence
      .to(tool, { x: () => dx() + direction * 23, y: () => dy() - 36, scale: .65, rotation: direction * 14, duration: flight * .67, ease: 'power2.in' }, start)
      .to(tool, { x: dx, y: () => dy() + 27, scale: .22, autoAlpha: 0, duration: flight * .33, ease: 'power2.in' }, '>')
  })
  sequence.to(sheet, { y: 22, duration: .3, ease: 'power2.inOut' }, close - .12)
  if (compact) {
    sequence.to(folders, { y: -14, scale: .88, duration: .45, ease: 'power2.inOut' }, close)
      .to(stage.querySelector('[data-folder-caption]'), { opacity: 0, duration: .3 }, close)
  } else {
    sequence
      .to(folders, { y: -48, scale: .8, autoAlpha: 0, filter: 'blur(8px)', duration: .48, ease: 'power2.inOut' }, close)
      .fromTo(content, { y: 42, scale: .9, opacity: 0, filter: 'blur(9px)', transformOrigin: '50% 15%' }, {
        y: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: .88, ease: 'power2.out',
      }, close + .04)
  }

  const trigger = ScrollTrigger.create({
    trigger: stage,
    start: compact ? 'top 58%' : 'top top',
    end: compact ? 'bottom 45%' : () => `+=${Math.max(1250, stage.clientHeight * 1.95)}`,
    pin: !compact,
    scrub: compact ? .22 : true,
    animation: sequence,
    invalidateOnRefresh: true,
    onUpdate: self => {
      const time = self.progress * sequence.duration()
      const phase = time < .04 ? 'idle' : time < close ? 'collect' : 'leave'
      if (stage.dataset.workspace !== phase) stage.dataset.workspace = phase
    },
  })

  return () => {
    trigger.kill()
    delete stage.dataset.workspace
    delete stage.dataset.workspaceCompact
  }
}
