import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ===================== NEURAL TOPOLOGY =====================

const NODE_COUNT = 24
const CONNECTION_DENSITY = 2.5
const MOUSE_INFLUENCE_RADIUS = 150
const BASE_SPEED = 0.5

interface NetworkNode {
  x: number
  y: number
  radius: number
  vx: number
  vy: number
  connections: number[]
}

interface Packet {
  speed: number
  progress: number
  active: boolean
  currentNode: number
  nextNode: number
}

function NeuralTopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    let width = canvas.offsetWidth
    let height = canvas.offsetHeight
    canvas.width = width * window.devicePixelRatio
    canvas.height = height * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    // Initialize nodes
    const nodes: NetworkNode[] = []
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 3 + Math.random() * 3,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        connections: [],
      })
    }

    // Build connections
    for (let i = 0; i < NODE_COUNT; i++) {
      const distances: { idx: number; dist: number }[] = []
      for (let j = 0; j < NODE_COUNT; j++) {
        if (i === j) continue
        const dx = nodes[i].x - nodes[j].x
        const dy = nodes[i].y - nodes[j].y
        distances.push({ idx: j, dist: Math.sqrt(dx * dx + dy * dy) })
      }
      distances.sort((a, b) => a.dist - b.dist)
      const connectionCount = Math.floor(1 + Math.random() * CONNECTION_DENSITY)
      for (let k = 0; k < Math.min(connectionCount, distances.length); k++) {
        if (distances[k].dist < 200) {
          nodes[i].connections.push(distances[k].idx)
        }
      }
    }

    // Initialize packets
    const packets: Packet[] = []
    for (let i = 0; i < 8; i++) {
      const startNode = Math.floor(Math.random() * NODE_COUNT)
      const nextNode =
        nodes[startNode].connections[
          Math.floor(Math.random() * nodes[startNode].connections.length)
        ] || 0
      packets.push({
        speed: BASE_SPEED * (0.5 + Math.random()),
        progress: Math.random(),
        active: true,
        currentNode: startNode,
        nextNode,
      })
    }

    const mouse = { x: -1000, y: -1000 }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
    }
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)

    let rafId: number
    let lastTime = performance.now()

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const now = performance.now()
      const deltaTime = now - lastTime
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      // Update nodes
      for (const node of nodes) {
        node.x += node.vx
        node.y += node.vy

        if (node.x < -10) node.x = width + 10
        if (node.x > width + 10) node.x = -10
        if (node.y < -10) node.y = height + 10
        if (node.y > height + 10) node.y = -10

        // Mouse influence
        const dx = node.x - mouse.x
        const dy = node.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < MOUSE_INFLUENCE_RADIUS) {
          const force = (MOUSE_INFLUENCE_RADIUS - dist) / MOUSE_INFLUENCE_RADIUS
          const angle = Math.atan2(dy, dx)
          node.x += Math.cos(angle) * force * 2
          node.y += Math.sin(angle) * force * 2
        }
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i]
        for (const neighborIdx of node.connections) {
          if (neighborIdx < i) continue
          const neighbor = nodes[neighborIdx]
          const dx = node.x - neighbor.x
          const dy = node.y - neighbor.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist > 150) continue

          ctx.strokeStyle = `rgba(100, 210, 255, ${1 - dist / 150})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(node.x, node.y)
          ctx.lineTo(neighbor.x, neighbor.y)
          ctx.stroke()
        }
      }

      // Update and draw packets
      for (const packet of packets) {
        if (!packet.active) continue

        packet.progress += packet.speed * deltaTime * 0.001

        if (packet.progress >= 1) {
          packet.progress = 0
          packet.currentNode = packet.nextNode
          const connections = nodes[packet.currentNode].connections
          if (connections.length > 0) {
            packet.nextNode =
              connections[Math.floor(Math.random() * connections.length)]
          }
        }

        const fromNode = nodes[packet.currentNode]
        const toNode = nodes[packet.nextNode]
        const x = fromNode.x + (toNode.x - fromNode.x) * packet.progress
        const y = fromNode.y + (toNode.y - fromNode.y) * packet.progress

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 6)
        gradient.addColorStop(0, 'rgba(255,255,255,1)')
        gradient.addColorStop(1, 'rgba(74, 144, 226, 0)')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw nodes
      for (const node of nodes) {
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.radius * 2
        )
        gradient.addColorStop(0, 'rgba(80, 200, 120, 0.8)')
        gradient.addColorStop(1, 'rgba(80, 200, 120, 0)')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * 2, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = 'rgba(255,255,255,0.9)'
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * 0.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    animate()

    const handleResize = () => {
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = width * window.devicePixelRatio
      canvas.height = height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full min-h-[400px] md:min-h-[500px] rounded-2xl"
      style={{ background: 'transparent' }}
    />
  )
}

// ===================== SIGNAL STREAM =====================

const automationText = `IF motion_detected AND time > 22:00 THEN activate sleep_sequence
SET bedroom_lights = 10%
SET thermostat = 18C
LOCK all_doors
ENABLE night_mode_surveillance
WAIT 30min
IF no_motion THEN activate_deep_sleep
SET all_lights = OFF
SET hvac = eco_mode
LOG event: sleep_sequence_complete`

function SignalStream() {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const speed = 45

  useEffect(() => {
    if (currentIndex >= automationText.length) return
    const timer = setTimeout(() => {
      setDisplayedText((prev) => prev + automationText[currentIndex])
      setCurrentIndex((prev) => prev + 1)
    }, speed)
    return () => clearTimeout(timer)
  }, [currentIndex])

  // Reset on scroll into view
  useEffect(() => {
    const section = document.querySelector('#intelligence')
    if (!section) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setDisplayedText('')
            setCurrentIndex(0)
          }
        })
      },
      { threshold: 0.3 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const words = displayedText.split(' ')

  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px] glass-panel rounded-2xl p-6 md:p-8 flex flex-col">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-3 h-3 rounded-full bg-signal animate-pulse" />
        <span className="text-[11px] font-mono uppercase tracking-widest text-ash">
          Automation Logic Stream
        </span>
      </div>
      <div className="font-mono text-sm md:text-base leading-relaxed tracking-wide flex-1 overflow-hidden">
        {words.map((word, wIndex) => (
          <span
            key={wIndex}
            className={`${
              wIndex === words.length - 1 ? '' : 'text-signal'
            }`}
          >
            {word}
            {wIndex < words.length - 1 ? ' ' : ''}
          </span>
        ))}
        {currentIndex < automationText.length && (
          <span className="inline-block w-2 h-5 bg-lumina ml-1 align-middle animate-pulse" />
        )}
      </div>
      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
        <span className="text-[10px] font-mono text-ash">
          SmartNest AI v3.2.1
        </span>
        <span className="text-[10px] font-mono text-signal">
          ● Live
        </span>
      </div>
    </div>
  )
}

// ===================== MAIN SECTION =====================

export default function IntelligenceTerminal() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cols = section.querySelectorAll('.intelligence-col')
    gsap.fromTo(
      cols,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      id="intelligence"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-void z-20"
    >
      <div className="w-full px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-6">
            <SparklesIcon />
            <span className="text-xs font-mono uppercase tracking-widest text-ash">
              Neural Automation Engine
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-4 tracking-tight">
            Intelligence Terminal
          </h2>
          <p className="text-ash text-base md:text-lg max-w-xl mx-auto">
            Watch your home think. Real-time automation logic flows from device to action.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <div className="intelligence-col">
            <NeuralTopologyCanvas />
          </div>
          <div className="intelligence-col">
            <SignalStream />
          </div>
        </div>
      </div>
    </section>
  )
}

function SparklesIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#A78BFA"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  )
}
