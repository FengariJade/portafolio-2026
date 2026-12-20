import type { gsap } from 'gsap'

type AccentPose = [x: number, y: number, rotation: number, pitch: number, scale: number]
type AccentBeat = [
  name: string, enter: number, visible: number, hide: number, gone: number,
  arrival: AccentPose, departure: AccentPose,
]

const projectBeats: AccentBeat[] = [
  ['interface', .01, .16, .24, .39, [-85, -145, -25, -46, .68], [48, -132, 19, 35, .63]],
  ['usability', .10, .25, .34, .49, [78, -122, 28, -28, .66], [-35, -145, -22, 42, .66]],
  ['prism', .22, .37, .49, .66, [65, 84, -38, 20, .38], [95, 62, 45, -15, .42]],
  ['interaction', .29, .44, .55, .70, [-75, 156, -27, 48, .72], [44, 144, 22, -36, .62]],
  ['craft', .46, .61, .72, .86, [-64, -155, -17, -50, .64], [52, -120, 26, 30, .66]],
  ['responsive', .59, .74, .83, .98, [96, -75, 24, 36, .66], [55, -144, -18, -38, .62]],
  ['development', .70, .84, .88, 1, [60, 155, 32, 42, .62], [105, 138, -20, -35, .58]],
]

const designBeats: AccentBeat[] = [
  ['prototype', .05, .27, .54, .74, [95, -138, 28, -44, .64], [68, -138, -25, 38, .60]],
  ['identity', .25, .46, .68, .89, [-80, 150, -26, 46, .65], [-50, 142, 22, -38, .62]],
]

function pose([x, y, rotation, pitch, scale]: AccentPose, compact: boolean) {
  const travel = compact ? .48 : 1
  return { xPercent: x * travel, yPercent: y * travel, rotation: rotation * travel, rotationX: pitch * travel, scale }
}

function addAccents(sequence: gsap.core.Timeline, scene: HTMLElement, attribute: string, beats: AccentBeat[], start: number, end: number, compact: boolean) {
  const span = end - start
  beats.forEach(([name, enter, visible, hide, gone, arrival, departure]) => {
    const mark = scene.querySelector(`[${attribute}="${name}"] [data-accent-motion]`)
    if (!mark) return
    const enterAt = start + span * enter
    const leaveAt = start + span * hide
    const entranceDuration = span * (visible - enter)
    const exitDuration = span * (gone - hide)

    // The opacity timing is separate so the physical overshoot stays fully visible.
    sequence
      .fromTo(mark, {
        ...pose(arrival, compact), transformPerspective: 650, transformOrigin: '50% 50%',
      }, {
        ...pose([0, 0, 0, 0, 1], compact), duration: entranceDuration, ease: 'back.out(1.55)',
      }, enterAt)
      .fromTo(mark, { autoAlpha: 0 }, { autoAlpha: 1, duration: entranceDuration * .48, ease: 'power2.out' }, enterAt)
      .to(mark, { ...pose(departure, compact), duration: exitDuration, ease: 'power2.in' }, leaveAt)
      .to(mark, { autoAlpha: 0, duration: exitDuration * .65, ease: 'power1.in' }, leaveAt + exitDuration * .35)
  })
}

export function addProjectTitleAccents(sequence: gsap.core.Timeline, intro: HTMLElement, start: number, end: number, compact = false) {
  addAccents(sequence, intro, 'data-title-accent', projectBeats, start, end, compact)
}

export function addDesignTitleAccents(sequence: gsap.core.Timeline, bridge: HTMLElement, start: number, end: number, compact = false) {
  addAccents(sequence, bridge, 'data-design-sticker', designBeats, start, end, compact)
}
