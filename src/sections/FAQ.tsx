import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown, HelpCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const faqs = [
  {
    question: 'What is SmartNest and how does it work?',
    answer: 'SmartNest is an intelligent home automation platform that connects all your smart devices into one unified ecosystem. Using our NestCore Hub, you can control lights, climate, security, appliances, and more from a single app. The system uses AI to learn your habits and automatically optimize your home.',
  },
  {
    question: 'Which devices are compatible with SmartNest?',
    answer: 'SmartNest supports over 500+ devices across all major protocols including Zigbee, Z-Wave, Matter, Thread, WiFi, and Bluetooth. This includes brands like Philips Hue, Amazon Alexa, Google Nest, Samsung SmartThings, and many more. Our compatibility list grows weekly.',
  },
  {
    question: 'Is SmartNest easy to install?',
    answer: 'Absolutely! Most SmartNest products are plug-and-play. Our app provides step-by-step guided setup that takes less than 10 minutes per device. No wiring or technical expertise needed. For complex installations, we offer professional installation services in major Indian cities.',
  },
  {
    question: 'Can I control my home when I am away?',
    answer: 'Yes, SmartNest provides full remote access through our mobile app. You can monitor cameras, adjust thermostats, turn lights on/off, lock doors, and receive security alerts from anywhere in the world with an internet connection.',
  },
  {
    question: 'How secure is the SmartNest system?',
    answer: 'Security is our top priority. All communications use bank-grade AES-256 encryption. We offer biometric login, two-factor authentication, and local processing options so your data never leaves your home unless you choose cloud features.',
  },
  {
    question: 'What is the warranty and return policy?',
    answer: 'All SmartNest products come with a 2-year warranty and 30-day no-questions-asked return policy. If you are not satisfied, simply contact our support team at chinchawaledhanshree@gmail.com or call 7738283162 for a hassle-free return.',
  },
  {
    question: 'Do you offer EMI or payment plans?',
    answer: 'Yes! We offer flexible EMI options starting from ₹1,500 per month on purchases above ₹10,000. We partner with major Indian banks and BNPL providers like Bajaj Finserv, HDFC, and ICICI for easy monthly payments.',
  },
  {
    question: 'How does the Admin Panel price control work?',
    answer: 'The Admin Panel lets you manage product prices in real-time. Use the + and − buttons to adjust by ₹50, ₹500, or ₹1,000 steps, or click the price directly to enter a custom value. All changes save automatically to localStorage and reflect instantly on the store page.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const items = section.querySelectorAll('.faq-item')
    gsap.fromTo(
      items,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.08,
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
      <div className="w-full px-6 lg:px-12 xl:px-20 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-6">
            <HelpCircle className="w-3.5 h-3.5 text-lumina" />
            <span className="text-xs font-mono uppercase tracking-widest text-ash">
              Support Center
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-ash text-base md:text-lg max-w-xl mx-auto">
            Everything you need to know about SmartNest. Can not find what you are looking for? Reach out to our team.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="faq-item glass-panel rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left"
              >
                <span className="text-sm md:text-base font-medium text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-ash flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <p className="px-5 md:px-6 pb-5 md:pb-6 text-sm text-ash leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
