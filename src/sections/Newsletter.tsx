import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, ArrowRight, Sparkles, Check } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    gsap.fromTo(
      section.querySelector('.newsletter-content'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setEmail('')
      }, 3000)
    }
  }

  return (
    <section ref={sectionRef} className="relative w-full py-24 md:py-32 bg-void z-20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-lumina/5 blur-[120px]" />
      </div>

      <div className="newsletter-content relative w-full px-6 lg:px-12 xl:px-20 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-6">
          <Sparkles className="w-3.5 h-3.5 text-lumina" />
          <span className="text-xs font-mono uppercase tracking-widest text-ash">
            Stay Updated
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl font-light text-white mb-4 tracking-tight">
          Smart Living, Delivered
        </h2>
        <p className="text-ash text-base md:text-lg max-w-xl mx-auto mb-10">
          Get exclusive deals, new product launches, smart home tips, and automation recipes delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto">
          <div className="relative w-full">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ash" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-ash focus:outline-none focus:border-lumina/50 transition-colors"
              required
            />
          </div>
          <button
            type="submit"
            className={`w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
              submitted
                ? 'bg-signal/20 text-signal border border-signal/30'
                : 'bg-lumina hover:bg-lumina/90 text-white'
            }`}
          >
            {submitted ? <><Check className="w-4 h-4" /> Subscribed!</> : <><ArrowRight className="w-4 h-4" /> Subscribe</>}
          </button>
        </form>

        <p className="text-[11px] text-ash/60 mt-4">
          No spam, ever. Unsubscribe anytime. By subscribing you agree to our Privacy Policy.
        </p>
      </div>
    </section>
  )
}
