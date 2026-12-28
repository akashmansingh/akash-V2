import { useEffect, useRef } from 'react'
import {
  BufferAttribute,
  BufferGeometry,
  Clock,
  FogExp2,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
  WireframeGeometry,
} from 'three'

const FRAME_INTERVAL = 1000 / 30

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      // WebGL unavailable or blocked — the pitch-black CSS background is enough.
      return
    }

    const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 1.5)
    const scene = new Scene()
    scene.fog = new FogExp2(0x000000, 0.048)

    const camera = new PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    )
    camera.position.z = 14

    renderer.setPixelRatio(pixelRatio())
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Subtle monochrome depth starfield (lighter on small screens)
    const particleCount = window.innerWidth < 768 ? 450 : 1000
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 34
      positions[i3 + 1] = (Math.random() - 0.5) * 28
      positions[i3 + 2] = (Math.random() - 0.5) * 22
    }

    const particleGeo = new BufferGeometry()
    particleGeo.setAttribute('position', new BufferAttribute(positions, 3))

    const particleMat = new PointsMaterial({
      color: 0xe4e4e7,
      size: 0.042,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    })

    const particles = new Points(particleGeo, particleMat)
    scene.add(particles)

    // Subtle rotating geometric wireframe
    const ringGeo = new IcosahedronGeometry(4.2, 2)
    const ringWire = new WireframeGeometry(ringGeo)
    const ringMat = new LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.045,
    })
    const wireframe = new LineSegments(ringWire, ringMat)
    wireframe.position.set(0, 0, -4)
    scene.add(wireframe)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    let scrollProgress = 0
    let rafId: number | null = null
    let lastFrame = 0
    let resizeTimer: number | null = null
    const clock = new Clock()

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollProgress = max > 0 ? window.scrollY / max : 0
    }

    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setPixelRatio(pixelRatio())
        renderer.setSize(window.innerWidth, window.innerHeight)
        if (reduced) renderFrame()
      }, 150)
    }

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()

      pointer.x += (pointer.tx - pointer.x) * 0.08
      pointer.y += (pointer.ty - pointer.y) * 0.08

      particles.rotation.y = elapsed * 0.015 + scrollProgress * 0.7
      particles.rotation.x = scrollProgress * 0.25 + pointer.y * 0.06

      wireframe.rotation.y = -elapsed * 0.03 + scrollProgress * 1.4
      wireframe.rotation.x = elapsed * 0.018 + pointer.y * 0.1
      wireframe.position.y = -scrollProgress * 2.2

      camera.position.x = pointer.x * 0.55
      camera.position.y = pointer.y * 0.35
      camera.position.z = 14 - scrollProgress * 2.0
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate)
      if (now - lastFrame < FRAME_INTERVAL) return
      lastFrame = now
      renderFrame()
    }

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      } else if (!reduced && rafId === null) {
        rafId = requestAnimationFrame(animate)
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    onScroll()
    if (reduced) {
      renderFrame()
    } else {
      rafId = requestAnimationFrame(animate)
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (resizeTimer !== null) window.clearTimeout(resizeTimer)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibility)

      particleGeo.dispose()
      particleMat.dispose()
      ringGeo.dispose()
      ringWire.dispose()
      ringMat.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  )
}
