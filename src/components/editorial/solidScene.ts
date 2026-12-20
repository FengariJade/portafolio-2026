import { gsap } from 'gsap'
import { getMotionEnabled, subscribeToMotion } from './motionPreference'
import {
  AmbientLight, DirectionalLight, Scene, OrthographicCamera, WebGLRenderer,
  Mesh, MeshPhysicalMaterial, IcosahedronGeometry,
  SRGBColorSpace, ACESFilmicToneMapping,
} from 'three'

export function mountSolids(root: HTMLElement) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setSize(360, 360)
  renderer.setClearColor(0, 0)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  const scene = new Scene()
  const camera = new OrthographicCamera(-2.6, 2.6, 2.6, -2.6, .1, 30)
  camera.position.z = 10
  const key = new DirectionalLight('#fff7ef', 4)
  key.position.set(-3, 5, 6)
  const fill = new DirectionalLight('#b6dfff', 2)
  fill.position.set(4, -1, 4)
  const rim = new DirectionalLight('#f4b0e9', 3)
  rim.position.set(2, 3, -3)
  scene.add(key, fill, rim, new AmbientLight('#ffffff', 1.1))
  const material = new MeshPhysicalMaterial({ color: '#b699fa', metalness: .25, roughness: .29, clearcoat: .8, clearcoatRoughness: .2 })
  const geometry = new IcosahedronGeometry(1.6, 0)
  const slots = Array.from(root.querySelectorAll<HTMLElement>('[data-solid="prism"]')).map((slot, index) => {
    const model = new Mesh(geometry, material)
    const canvas = slot.querySelector('canvas')!
    canvas.width = canvas.height = 360
    scene.add(model)
    return { slot, model, context: canvas.getContext('2d'), index }
  })
  let motionEnabled = getMotionEnabled()
  let previous = -1
  let dirty = true
  let lastTime = 0
  const invalidate = () => { dirty = true }
  const observer = new ResizeObserver(invalidate)
  observer.observe(root)
  const states = new MutationObserver(invalidate)
  states.observe(root, { attributes: true, attributeFilter: ['data-project-phase'], subtree: true })
  function draw(time: number) {
    if (document.hidden || time - lastTime < 1 / 30) return
    const scroll = window.scrollY
    if (!dirty && scroll === previous) return
    previous = scroll
    dirty = false
    lastTime = time
    slots.forEach(({ model }) => { model.visible = false })
    for (const { slot, model, context, index } of slots) {
      const rect = slot.getBoundingClientRect()
      if (!context || !rect.width || rect.bottom < 0 || rect.top > innerHeight) continue
      const parent = slot.closest<HTMLElement>('[data-title-accent], [data-design-solid]')
      if (parent && +getComputedStyle(parent).opacity < .01) continue
      model.visible = true
      const turn = motionEnabled ? scroll * .002 : 0
      // Keep every silhouette facing the camera; scroll only rotates in its plane.
      model.rotation.set(0, 0, index * .31 + turn * (index % 2 ? -.25 : .25))
      renderer.render(scene, camera)
      context.clearRect(0, 0, 360, 360)
      context.drawImage(renderer.domElement, 0, 0)
      slot.dataset.solidReady = 'true'
      model.visible = false
    }
  }
  function lost() {
    slots.forEach(({slot}) => { delete slot.dataset.solidReady })
  }
  renderer.domElement.addEventListener('webglcontextlost', lost)
  const unsubscribe = subscribeToMotion(() => { motionEnabled = getMotionEnabled(); invalidate() })
  document.addEventListener('visibilitychange', invalidate)
  gsap.ticker.add(draw)
  return () => {
    gsap.ticker.remove(draw)
    observer.disconnect()
    states.disconnect()
    unsubscribe()
    document.removeEventListener('visibilitychange', invalidate)
    renderer.domElement.removeEventListener('webglcontextlost', lost)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
    lost()
  }
}
