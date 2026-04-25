import { useEffect, useState, useRef } from 'react'
import { Home, Cpu, Sparkles, Shield, ShoppingBag, ShoppingCart, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

const navLinks = [
  { label: 'Home', href: '#hero', icon: Home },
  { label: 'Ecosystem', href: '#ecosystem', icon: Cpu },
  { label: 'Intelligence', href: '#intelligence', icon: Sparkles },
  { label: 'Store', href: '#store', icon: ShoppingBag },
  { label: 'Security', href: '#footer', icon: Shield },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const { totalItems, setIsOpen } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-void/80 backdrop-blur-2xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-lumina to-cyan flex items-center justify-center">
            <Home className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-medium tracking-tight text-white">
            SmartNest
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm text-ash hover:text-white transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-lumina transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="relative w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-ash hover:text-white hover:bg-white/10 transition-all"
          >
            <ShoppingCart className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-lumina text-white text-[9px] font-mono flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <button className="px-4 py-2 text-sm text-ash hover:text-white transition-colors duration-300">
            Sign In
          </button>
          <button className="px-5 py-2 text-sm bg-lumina hover:bg-lumina/90 text-white rounded-md transition-all duration-300 shadow-glow hover:shadow-glow-strong">
            Get Started
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center text-white"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-void/95 backdrop-blur-2xl border-t border-white/5 px-6 py-6">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center gap-3 text-ash hover:text-white transition-colors duration-300"
              >
                <link.icon className="w-4 h-4" />
                <span className="text-sm">{link.label}</span>
              </a>
            ))}
            <div className="pt-4 border-t border-white/5 flex flex-col gap-3">
              <button className="w-full py-2.5 text-sm text-ash border border-white/10 rounded-md hover:text-white transition-colors">
                Sign In
              </button>
              <button className="w-full py-2.5 text-sm bg-lumina text-white rounded-md">
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
