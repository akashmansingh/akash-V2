import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x000000, 0.048)

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    )
    camera.position.z = 14

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Subtle monochrome depth starfield
    const particleCount = 1000
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 34
      positions[i3 + 1] = (Math.random() - 0.5) * 28
      positions[i3 + 2] = (Math.random() - 0.5) * 22
    }

    const particleGeo = new THREE.BufferGeometry()
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const particleMat = new THREE.PointsMaterial({
      color: 0xe4e4e7,
      size: 0.042,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    })

    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // Subtle rotating geometric wireframe
    const ringGeo = new THREE.IcosahedronGeometry(4.2, 2)
    const ringWire = new THREE.WireframeGeometry(ringGeo)
    const ringMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.045,
    })
    const wireframe = new THREE.LineSegments(ringWire, ringMat)
    wireframe.position.set(0, 0, -4)
    scene.add(wireframe)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    let scrollProgress = 0
    let rafId: number | null = null
    const clock = new THREE.Clock()

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2
    }

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollProgress = max > 0 ? window.scrollY / max : 0
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()

      pointer.x += (pointer.tx - pointer.x) * 0.04
      pointer.y += (pointer.ty - pointer.y) * 0.04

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

    const animate = () => {
      renderFrame()
      rafId = requestAnimationFrame(animate)
    }

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      } else if (!reduced && rafId === null) {
        animate()
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisibility)

    onScroll()
    if (reduced) {
      renderFrame()
    } else {
      animate()
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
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
