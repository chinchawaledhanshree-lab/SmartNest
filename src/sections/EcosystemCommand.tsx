import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Thermometer,
  Shield,
  Zap,
  Lightbulb,
  Droplets,
  Wind,
  Lock,
  Wifi,
  Speaker,
  Tv,
  Refrigerator,
  Flame,
  Activity,
  Eye,
  Bell,
  Radio,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface EcosystemCard {
  id: string
  title: string
  value: string
  unit: string
  icon: React.ComponentType<{ className?: string }>
  status: 'active' | 'standby' | 'alert'
  detail: string
  size: 'small' | 'medium' | 'large'
}

const ecosystemCards: EcosystemCard[] = [
  { id: 'climate', title: 'Climate Control', value: '22', unit: '°C', icon: Thermometer, status: 'active', detail: 'Living Room Auto', size: 'medium' },
  { id: 'security', title: 'Security System', value: 'Armed', unit: '', icon: Shield, status: 'active', detail: 'All zones secure', size: 'medium' },
  { id: 'energy', title: 'Energy Usage', value: '3.2', unit: 'kWh', icon: Zap, status: 'active', detail: '12% below avg', size: 'large' },
  { id: 'lighting', title: 'Smart Lighting', value: '8', unit: 'Active', icon: Lightbulb, status: 'active', detail: 'Evening mode', size: 'small' },
  { id: 'water', title: 'Water Monitor', value: '98', unit: '%', icon: Droplets, status: 'standby', detail: 'Tank level', size: 'small' },
  { id: 'air', title: 'Air Quality', value: '42', unit: 'AQI', icon: Wind, status: 'active', detail: 'Excellent', size: 'small' },
  { id: 'locks', title: 'Smart Locks', value: 'Locked', unit: '', icon: Lock, status: 'active', detail: '3/3 secured', size: 'small' },
  { id: 'wifi', title: 'Network', value: '856', unit: 'Mbps', icon: Wifi, status: 'active', detail: 'Mesh online', size: 'small' },
  { id: 'audio', title: 'Multi-Room Audio', value: '3', unit: 'Zones', icon: Speaker, status: 'standby', detail: 'Paused', size: 'medium' },
  { id: 'entertainment', title: 'Entertainment', value: 'Standby', unit: '', icon: Tv, status: 'standby', detail: 'TV off', size: 'small' },
  { id: 'kitchen', title: 'Kitchen Hub', value: 'On', unit: '', icon: Refrigerator, status: 'active', detail: 'Normal operation', size: 'medium' },
  { id: 'heating', title: 'Smart Heating', value: '20', unit: '°C', icon: Flame, status: 'active', detail: 'Bedroom 1', size: 'small' },
  { id: 'health', title: 'Appliance Health', value: '100', unit: '%', icon: Activity, status: 'active', detail: 'All optimal', size: 'small' },
  { id: 'surveillance', title: 'Surveillance', value: '4', unit: 'Cams', icon: Eye, status: 'active', detail: 'Recording', size: 'medium' },
  { id: 'alerts', title: 'Notifications', value: '0', unit: 'New', icon: Bell, status: 'standby', detail: 'All clear', size: 'small' },
  { id: 'sensors', title: 'IoT Sensors', value: '24', unit: 'Active', icon: Radio, status: 'active', detail: 'Full mesh', size: 'large' },
]

export default function EcosystemCommand() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string | null>(null)
  const cardScales = useRef<Record<string, { current: number; target: number }>>({})
  const rafRef = useRef<number>(0)

  // Initialize card scales
  useEffect(() => {
    ecosystemCards.forEach((card) => {
      cardScales.current[card.id] = { current: 1, target: 1 }
    })
  }, [])

  // Smooth hover animation loop
  useEffect(() => {
    const animate = () => {
      Object.entries(cardScales.current).forEach(([id, scale]) => {
        scale.current += (scale.target - scale.current) * 0.15
        const el = document.getElementById(`card-${id}`)
        if (el) {
          el.style.transform = `scale(${scale.current})`
          el.style.zIndex = scale.target > 1 ? '10' : '1'
        }
      })
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  // GSAP entrance animation
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.eco-card')
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 40%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const handleMouseEnter = (id: string) => {
    setActiveId(id)
    cardScales.current[id].target = 1.05
  }

  const handleMouseLeave = (id: string) => {
    setActiveId(null)
    cardScales.current[id].target = 1
  }

  const getStatusDot = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-signal'
      case 'alert':
        return 'bg-red-400'
      default:
        return 'bg-ash'
    }
  }

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-void z-20"
    >
      <div className="w-full px-6 lg:px-12 xl:px-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-ash">
              System Nominal • 14 Active Devices
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-4 tracking-tight">
            Ecosystem Command
          </h2>
          <p className="text-ash text-base md:text-lg max-w-xl mx-auto">
            Every device, every room, every moment — unified in one intelligent dashboard.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4"
        >
          {ecosystemCards.map((card) => {
            const Icon = card.icon
            const colSpan =
              card.size === 'large'
                ? 'col-span-2 row-span-2'
                : card.size === 'medium'
                  ? 'col-span-2'
                  : 'col-span-1'

            return (
              <div
                key={card.id}
                id={`card-${card.id}`}
                className={`eco-card glass-panel-hover rounded-2xl p-5 md:p-6 cursor-pointer relative overflow-hidden ${colSpan}`}
                onMouseEnter={() => handleMouseEnter(card.id)}
                onMouseLeave={() => handleMouseLeave(card.id)}
                style={{ willChange: 'transform' }}
              >
                {/* Glow effect on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none ${
                    activeId === card.id ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(74, 144, 226, 0.08) 0%, transparent 70%)',
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 text-lumina" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${getStatusDot(card.status)} ${
                          card.status === 'active' ? 'animate-pulse' : ''
                        }`}
                      />
                      <span className="text-[10px] font-mono uppercase text-ash">
                        {card.status}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-[11px] font-mono uppercase tracking-wider text-ash mb-1">
                    {card.title}
                  </h3>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl md:text-3xl font-light text-white tracking-tight">
                      {card.value}
                    </span>
                    {card.unit && (
                      <span className="text-xs text-ash">{card.unit}</span>
                    )}
                  </div>
                  <p className="text-[11px] text-ash mt-2">{card.detail}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
