import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Quote } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    avatar: 'PS',
    color: 'bg-lumina',
    rating: 5,
    text: 'SmartNest transformed my home completely. The climate control and security integration is seamless. I control everything from one app — lights, AC, locks, cameras. Absolutely worth every rupee.',
    product: 'NestCore Hub X1',
  },
  {
    name: 'Rahul Patel',
    location: 'Ahmedabad, India',
    avatar: 'RP',
    color: 'bg-signal',
    rating: 5,
    text: 'The MixMaster Pro is a game-changer for my bakery business. Dough consistency is perfect every time, and the app recipes save me hours. Built like a tank, runs like a dream.',
    product: 'MixMaster Pro All-in-One',
  },
  {
    name: 'Ananya Desai',
    location: 'Pune, India',
    avatar: 'AD',
    color: 'bg-cyan',
    rating: 5,
    text: 'I was skeptical about smart home tech, but SmartNest made it so easy. The setup took 10 minutes. Now my coffee maker starts brewing before my alarm goes off. Pure magic.',
    product: 'BrewMaster Smart',
  },
  {
    name: 'Vikram Joshi',
    location: 'Bangalore, India',
    avatar: 'VJ',
    color: 'bg-lavender',
    rating: 4,
    text: 'The security system is rock solid. I get instant alerts on my phone when someone approaches my door. The video quality on the VistaBell is crystal clear even at night.',
    product: 'VistaBell Pro',
  },
  {
    name: 'Sneha Reddy',
    location: 'Hyderabad, India',
    avatar: 'SR',
    color: 'bg-lumina',
    rating: 5,
    text: 'My energy bill dropped by 30% after installing the SmartNest ecosystem. The thermostat learns our schedule, lights turn off automatically, and I get weekly savings reports. Brilliant.',
    product: 'ClimateIQ Pro',
  },
  {
    name: 'Arjun Mehta',
    location: 'Delhi, India',
    avatar: 'AM',
    color: 'bg-signal',
    rating: 5,
    text: 'The CleanBot X5 navigates my entire 3BHK without getting stuck. The mopping feature is surprisingly effective. I run it every morning and come home to spotless floors.',
    product: 'CleanBot X5 Pro',
  },
]

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.testimonial-card')
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full py-24 md:py-32 bg-void z-20">
      <div className="w-full px-6 lg:px-12 xl:px-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-6">
            <Quote className="w-3.5 h-3.5 text-lumina" />
            <span className="text-xs font-mono uppercase tracking-widest text-ash">
              Customer Stories
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-4 tracking-tight">
            Loved by Homeowners
          </h2>
          <p className="text-ash text-base md:text-lg max-w-xl mx-auto">
            Join 50,000+ families across India who have upgraded their homes with SmartNest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card glass-panel-hover rounded-2xl p-6 md:p-8 relative"
            >
              <Quote className="w-8 h-8 text-lumina/20 absolute top-6 right-6" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className={`w-3.5 h-3.5 ${
                      j < t.rating ? 'text-lumina fill-lumina' : 'text-white/20'
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-white/80 leading-relaxed mb-6">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-medium`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{t.name}</p>
                  <p className="text-xs text-ash">{t.location}</p>
                </div>
                <span className="ml-auto text-[10px] font-mono text-ash px-2 py-1 rounded bg-white/5">
                  {t.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
