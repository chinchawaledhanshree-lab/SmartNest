import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  'Lighting',
  'Thermostats',
  'Security',
  'Energy',
  'Audio',
  'Kitchen',
  'Climate',
  'Surveillance',
  'Automation',
  'IoT Sensors',
]

export default function UnifiedTransition() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    gsap.fromTo(
      section,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.6,
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  // Duplicate for seamless loop
  const allCategories = [...categories, ...categories]

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 md:py-28 overflow-hidden z-20"
      style={{ backgroundColor: '#F4F4F0' }}
    >
      <div className="mb-8 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-graphite/50">
          Compatible Ecosystem
        </span>
      </div>

      <div ref={marqueeRef} className="relative w-full overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {allCategories.map((cat, i) => (
            <span
              key={i}
              className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-graphite/15 mx-6 md:mx-10 select-none"
              style={{ letterSpacing: '-0.02em' }}
            >
              {cat}
              <span className="text-graphite/30 mx-6 md:mx-10">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center max-w-lg mx-auto px-6">
        <p className="text-sm text-graphite/60 leading-relaxed">
          SmartNest seamlessly integrates with over 500+ devices across every major smart home protocol — Zigbee, Z-Wave, Matter, Thread, WiFi, and Bluetooth.
        </p>
      </div>
    </section>
  )
}
