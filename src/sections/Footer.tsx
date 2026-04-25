import { useEffect, useRef } from 'react'
import {
  Home,
  Twitter,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'

// ===================== GLOBAL MESH CANVAS =====================

function GlobalMeshCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    let width = canvas.offsetWidth
    let height = canvas.offsetHeight
    const dpr = Math.min(window.devicePixelRatio, 2)
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    const projectionScale = 2800
    const globeRadius = 500
    let rotation = 0
    const rotationSpeed = 0.0005

    // Generate sphere vertices
    const latitudes = 12
    const longitudes = 20
    const vertices: { x: number; y: number; z: number }[] = []
    const edges: [number, number][] = []

    for (let lat = 0; lat <= latitudes; lat++) {
      const phi = (Math.PI * lat) / latitudes
      for (let lon = 0; lon <= longitudes; lon++) {
        const theta = (2 * Math.PI * lon) / longitudes
        vertices.push({
          x: globeRadius * Math.sin(phi) * Math.cos(theta),
          y: globeRadius * Math.cos(phi),
          z: globeRadius * Math.sin(phi) * Math.sin(theta),
        })
      }
    }

    // Build edges
    for (let lat = 0; lat < latitudes; lat++) {
      for (let lon = 0; lon < longitudes; lon++) {
        const current = lat * (longitudes + 1) + lon
        const right = lat * (longitudes + 1) + ((lon + 1) % (longitudes + 1))
        const below = (lat + 1) * (longitudes + 1) + lon
        edges.push([current, right])
        edges.push([current, below])
      }
    }

    function project3D(
      x: number,
      y: number,
      z: number
    ): { x: number; y: number; scale: number } {
      const cosR = Math.cos(rotation)
      const sinR = Math.sin(rotation)
      const rx = x * cosR - z * sinR
      const rz = x * sinR + z * cosR
      const scale = projectionScale / (projectionScale + rz)
      return { x: rx * scale, y: y * scale, scale }
    }

    let rafId: number

    const draw = () => {
      rafId = requestAnimationFrame(draw)
      ctx.fillStyle = '#050507'
      ctx.fillRect(0, 0, width, height)

      rotation += rotationSpeed

      const centerX = width / 2
      const centerY = height / 2

      // Draw edges
      for (const [a, b] of edges) {
        const vA = vertices[a]
        const vB = vertices[b]
        const pA = project3D(vA.x, vA.y, vA.z)
        const pB = project3D(vB.x, vB.y, vB.z)

        // Only draw if facing camera
        if (pA.scale > 0.8 && pB.scale > 0.8) {
          const gradient = ctx.createLinearGradient(
            centerX + pA.x,
            centerY + pA.y,
            centerX + pB.x,
            centerY + pB.y
          )
          gradient.addColorStop(0, 'rgba(26, 26, 36, 0.8)')
          gradient.addColorStop(1, 'rgba(74, 144, 226, 0.4)')
          ctx.strokeStyle = gradient
          ctx.lineWidth = 1.5 * ((pA.scale + pB.scale) / 2)
          ctx.beginPath()
          ctx.moveTo(centerX + pA.x, centerY + pA.y)
          ctx.lineTo(centerX + pB.x, centerY + pB.y)
          ctx.stroke()
        }
      }

      // Draw vertices as small dots
      for (const v of vertices) {
        const p = project3D(v.x, v.y, v.z)
        if (p.scale > 0.8) {
          const alpha = (p.scale - 0.8) * 2
          ctx.fillStyle = `rgba(100, 210, 255, ${alpha * 0.6})`
          ctx.beginPath()
          ctx.arc(centerX + p.x, centerY + p.y, 2 * p.scale, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
    draw()

    const handleResize = () => {
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[300px] md:h-[400px]"
      style={{ background: '#050507' }}
    />
  )
}

// ===================== FOOTER =====================

const footerLinks = {
  Product: [
    'Features',
    'Integrations',
    'Pricing',
    'Changelog',
    'Roadmap',
  ],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Partners'],
  Developers: [
    'Documentation',
    'API Reference',
    'SDK',
    'Community',
    'Status',
  ],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies', 'Compliance'],
}

export default function Footer() {
  return (
    <footer id="footer" className="relative w-full bg-void z-20">
      {/* Global Mesh Globe */}
      <div className="w-full">
        <GlobalMeshCanvas />
      </div>

      {/* Overlay text on globe */}
      <div className="relative -mt-[200px] md:-mt-[250px] text-center mb-16 px-6">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan/60">
          Global Infrastructure
        </span>
        <h3 className="text-2xl md:text-4xl font-light text-white mt-3 tracking-tight">
          SmartNest Worldwide
        </h3>
        <p className="text-ash text-sm mt-3 max-w-md mx-auto">
          Processing millions of automation events daily across 40+ countries.
        </p>
      </div>

      {/* Footer Links */}
      <div className="w-full px-6 lg:px-12 xl:px-20 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-lumina to-cyan flex items-center justify-center">
                <Home className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-medium tracking-tight text-white">
                SmartNest
              </span>
            </div>
            <p className="text-sm text-ash leading-relaxed mb-6 max-w-xs">
              The intelligent home ecosystem that learns, adapts, and evolves with you.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-ash hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-ash hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-ash hover:text-white hover:bg-white/10 transition-all duration-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-mono uppercase tracking-widest text-ash mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-ash hover:text-white transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-white/5 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 text-ash">
              <MapPin className="w-4 h-4 text-lumina" />
              <span className="text-sm">Vangani, Maharashtra (India) - 421503</span>
            </div>
            <div className="flex items-center gap-3 text-ash">
              <Mail className="w-4 h-4 text-lumina" />
              <span className="text-sm">chinchawaledhanshree@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-ash">
              <Phone className="w-4 h-4 text-lumina" />
              <span className="text-sm">7738283162</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <p className="text-xs text-ash">
            © 2025 SmartNest Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-ash hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-ash hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-xs text-ash hover:text-white transition-colors"
            >
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
