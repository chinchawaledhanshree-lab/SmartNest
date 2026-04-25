import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { ArrowRight, ChevronDown } from 'lucide-react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasContainerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef(0)
  const cameraZRef = useRef(5)
  const cubeOpacityRef = useRef(1)

  useEffect(() => {
    const container = canvasContainerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0xe5e7eb, 0.15)

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    )
    camera.position.set(0, 0, 5)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    container.appendChild(renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8)
    scene.add(ambientLight)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0)
    directionalLight.position.set(5, 5, 5)
    scene.add(directionalLight)

    // Procedural Fingerprint Texture
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, 256, 256)
    const fingerprintTexture = new THREE.CanvasTexture(canvas)

    let cx = 128
    let cy = 128

    const drawInterval = setInterval(() => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)'
      ctx.fillRect(0, 0, 256, 256)
      ctx.strokeStyle = '#4A90E2'
      ctx.lineWidth = 2
      ctx.lineCap = 'round'
      for (let i = 0; i < 6; i++) {
        const radius = 20 + i * 15
        ctx.beginPath()
        ctx.arc(cx, cy, radius, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2)
        ctx.stroke()
      }
      fingerprintTexture.needsUpdate = true
    }, 100)

    // Cube geometry and material
    const geometry = new THREE.BoxGeometry(2.5, 2.5, 2.5)
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0.1,
      emissive: 0x4A90E2,
      emissiveIntensity: 0.0,
      transparent: true,
      opacity: 0.95,
      map: fingerprintTexture,
    })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    // Animation loop
    let rafId: number
    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const time = performance.now() * 0.001

      cube.position.y = Math.sin(time * 0.5) * 0.05
      cube.rotation.y += 0.005
      cube.rotation.x = Math.sin(time * 0.2) * 0.05
      material.emissiveIntensity = 0.2 + Math.sin(time * 2) * 0.1

      const t = Date.now() * 0.0005
      cx = 128 + Math.sin(t) * 50
      cy = 128 + Math.cos(t * 0.8) * 50
      fingerprintTexture.needsUpdate = true

      // Scroll-driven camera
      const targetZ = 5 - scrollRef.current * 0.008
      cameraZRef.current += (targetZ - cameraZRef.current) * 0.05
      camera.position.z = Math.max(cameraZRef.current, 0.5)

      // Fade cube as camera gets close
      if (camera.position.z < 3) {
        const fadeProgress = Math.max(0, (camera.position.z - 0.5) / 2.5)
        cubeOpacityRef.current = fadeProgress
        material.opacity = fadeProgress * 0.95
      } else {
        material.opacity = 0.95
      }

      renderer.render(scene, camera)
    }
    animate()

    // Scroll handler
    const handleScroll = () => {
      scrollRef.current = window.scrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      clearInterval(drawInterval)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
      fingerprintTexture.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  const handleExplore = (e: React.MouseEvent) => {
    e.preventDefault()
    const target = document.querySelector('#ecosystem')
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  const handleGetStarted = (e: React.MouseEvent) => {
    e.preventDefault()
    const target = document.querySelector('#intelligence')
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full"
      style={{ height: '200vh' }}
    >
      <div
        ref={canvasContainerRef}
        className="fixed inset-0 z-0"
        style={{ pointerEvents: 'none' }}
      />
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center z-10 pointer-events-none">
        <div className="text-center px-6 max-w-3xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-graphite mb-6">
            SmartNest
          </h1>
          <p className="text-lg md:text-xl text-graphite/70 font-normal mb-10 max-w-xl mx-auto leading-relaxed">
            Intelligence that lives with you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto">
            <button
              onClick={handleGetStarted}
              className="px-8 py-3.5 bg-lumina hover:bg-lumina/90 text-white rounded-md text-sm font-medium transition-all duration-300 shadow-glow hover:shadow-glow-strong flex items-center gap-2"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleExplore}
              className="px-8 py-3.5 border border-graphite/20 hover:border-graphite/40 text-graphite rounded-md text-sm font-medium transition-all duration-300 flex items-center gap-2 bg-white/50 backdrop-blur-sm"
            >
              Explore Features
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-graphite/40">
          <span className="text-xs font-mono uppercase tracking-widest">Scroll to explore</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-graphite/40 to-transparent" />
        </div>
      </div>
    </section>
  )
}
