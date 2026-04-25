import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import Lenis from 'lenis'
import { ProductProvider } from './context/ProductContext'
import { CartProvider } from './context/CartContext'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import EcosystemCommand from './sections/EcosystemCommand'
import IntelligenceTerminal from './sections/IntelligenceTerminal'
import SmartStore from './sections/SmartStore'
import Testimonials from './sections/Testimonials'
import FAQ from './sections/FAQ'
import Newsletter from './sections/Newsletter'
import UnifiedTransition from './sections/UnifiedTransition'
import Footer from './sections/Footer'
import CartDrawer from './sections/CartDrawer'
import FloatingParticles from './sections/FloatingParticles'
import AdminPanel from './pages/AdminPanel'

function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <EcosystemCommand />
        <IntelligenceTerminal />
        <SmartStore />
        <Testimonials />
        <FAQ />
        <Newsletter />
        <UnifiedTransition />
        <Footer />
      </main>
    </>
  )
}

export default function App() {
  const lenisRef = useRef<Lenis | null>(null)
  const location = useLocation()

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <ProductProvider>
      <CartProvider>
        <div className="relative min-h-screen bg-void overflow-x-hidden">
          <FloatingParticles />
          <CartDrawer />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/store"
              element={
                <>
                  <Navigation />
                  <main className="pt-20">
                    <SmartStore />
                    <Footer />
                  </main>
                </>
              }
            />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </div>
      </CartProvider>
    </ProductProvider>
  )
}
