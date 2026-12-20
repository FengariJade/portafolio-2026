import { gsap } from 'gsap'
import {
  AmbientLight, DirectionalLight, ExtrudeGeometry, Mesh, MeshStandardMaterial,
  OrthographicCamera, Path, Scene, Shape, WebGLRenderer,
} from 'three'

function hexagon(path: Path, radius: number, direction: number) {
  for (let side = 0; side < 6; side++) {
    const angle = side * Math.PI / 3 * direction
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (side === 0) path.moveTo(x, y)
    else path.lineTo(x, y)
  }
  path.closePath()
}

export function mountPrism(stage: HTMLElement) {
  const canvas = stage.querySelector('canvas')
  const context = canvas?.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!canvas || !context) return

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.setClearColor(0, 0)

  const profile = new Shape()
  const opening = new Path()
  hexagon(profile, 1.62, 1)
  hexagon(opening, .91, -1)
  profile.holes.push(opening)
  const geometry = new ExtrudeGeometry(profile, { depth: .36, bevelSize: .12, bevelThickness: .11, bevelSegments: 1 })
  geometry.center()
  const faces = new MeshStandardMaterial({ color: '#ebc2fa', roughness: .43, metalness: .19 })
  const sides = new MeshStandardMaterial({ color: '#9063ce', roughness: .47, metalness: .17 })
  const prism = new Mesh(geometry, [faces, sides])
  prism.rotation.set(0, 0, .35)

  const scene = new Scene()
  const camera = new OrthographicCamera(-2.18, 2.18, 2.18, -2.18, .1, 30)
  camera.position.z = 8
  const main = new DirectionalLight('#fff2ff', 3)
  main.position.set(-3, 4, 5)
  const rim = new DirectionalLight('#b8a0ff', 1.75)
  rim.position.set(4, -2, -3)
  scene.add(prism, main, rim, new AmbientLight('#e8d6ff', .9))

  function render() { renderer.render(scene, camera) }

  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect
    if (!width || !height) return
    renderer.setSize(width, height, false)
    render()
    stage.dataset.prismRendered = 'true'
  })
  resize.observe(stage)

  const turn = gsap.quickTo(prism.rotation, 'z', { duration: .65, ease: 'power3.out', onUpdate: render })
  let frame: DOMRect | undefined
  function enter() { frame = stage.getBoundingClientRect() }
  function move(event: PointerEvent) {
    if (!frame || event.pointerType === 'touch') return
    turn(.35 + ((event.clientX - frame.left) / frame.width - .5) * .4)
  }
  function leave() {
    frame = undefined
    turn(.35)
  }
  const touchLayout = window.matchMedia('(max-width: 767px) and (pointer: coarse)')
  let visible = false
  function turnOnScroll() {
    if (!touchLayout.matches || !visible) return
    const bounds = stage.getBoundingClientRect()
    const relative = gsap.utils.clamp(0, 1, (bounds.top + bounds.height / 2) / Math.max(window.innerHeight, 1))
    turn(.35 + (.5 - relative) * .68)
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) turnOnScroll()
  })
  visibility.observe(stage)
  window.addEventListener('scroll', turnOnScroll, { passive: true })
  function showFallback() { delete stage.dataset.prismRendered }
  stage.addEventListener('pointerenter', enter)
  stage.addEventListener('pointermove', move)
  stage.addEventListener('pointerleave', leave)
  canvas.addEventListener('webglcontextlost', showFallback)

  return () => {
    resize.disconnect()
    visibility.disconnect()
    window.removeEventListener('scroll', turnOnScroll)
    turn.tween.kill()
    stage.removeEventListener('pointerenter', enter)
    stage.removeEventListener('pointermove', move)
    stage.removeEventListener('pointerleave', leave)
    canvas.removeEventListener('webglcontextlost', showFallback)
    geometry.dispose()
    faces.dispose()
    sides.dispose()
    renderer.dispose()
    showFallback()
  }
}
