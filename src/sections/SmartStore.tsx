import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ShoppingCart,
  Star,
  TrendingUp,
  Zap,
  Thermometer,
  Eye,
  Radio,
  Speaker,
  ChevronRight,
  Settings,
  Tv,
  Cpu,
  UtensilsCrossed,
  HardHat,
  Wifi,
} from 'lucide-react'
import { useProducts } from '../context/ProductContext'
import { useCart } from '../context/CartContext'
import type { ProductData } from '../context/ProductContext'
import ProductDetail from './ProductDetail'

gsap.registerPlugin(ScrollTrigger)

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Lighting: Zap,
  Essential: Zap,
  Security: Eye,
  Climate: Thermometer,
  Audio: Speaker,
  Hub: Radio,
  Entertainment: Tv,
  Appliances: Cpu,
  Kitchen: UtensilsCrossed,
  Machines: HardHat,
  Wireless: Wifi,
}

const categories = ['All', 'Lighting', 'Security', 'Climate', 'Audio', 'Essential', 'Hub', 'Entertainment', 'Appliances', 'Kitchen', 'Machines', 'Wireless']

function ProductCard({ product, onClick }: { product: ProductData; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  const { addToCart } = useCart()
  const Icon = iconMap[product.category] || Zap

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <div
      className="product-card group glass-panel-hover rounded-2xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {/* Image Area */}
      <div className="relative aspect-square overflow-hidden bg-graphite/50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider ${
                product.badge === 'Trending'
                  ? 'bg-lumina/20 text-lumina border border-lumina/30'
                  : product.badge === 'Best Seller'
                    ? 'bg-signal/20 text-signal border border-signal/30'
                    : product.badge === 'Top Rated'
                      ? 'bg-lavender/20 text-lavender border border-lavender/30'
                      : product.badge === 'New'
                        ? 'bg-cyan/20 text-cyan border border-cyan/30'
                        : 'bg-white/10 text-white border border-white/20'
              }`}
            >
              {product.badge === 'Trending' && <TrendingUp className="w-3 h-3" />}
              {product.badge === 'Best Seller' && <Zap className="w-3 h-3" />}
              {product.badge}
            </span>
          </div>
        )}

        {/* Quick Add Button */}
        <div
          className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <button
            onClick={handleAddToCart}
            className="w-full py-2.5 bg-lumina hover:bg-lumina/90 text-white rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-5">
        <div className="flex items-center gap-2 mb-2">
          <Icon className="w-3.5 h-3.5 text-lumina" />
          <span className="text-[10px] font-mono uppercase tracking-wider text-ash">
            {product.category}
          </span>
        </div>

        <h3 className="text-sm md:text-base font-medium text-white mb-1 group-hover:text-lumina transition-colors duration-300">
          {product.name}
        </h3>

        <p className="text-[11px] text-ash leading-relaxed mb-3">
          {product.tagline}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.features.map((feature) => (
            <span
              key={feature}
              className="px-2 py-0.5 rounded text-[10px] font-mono text-ash bg-white/5 border border-white/5"
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? 'text-lumina fill-lumina'
                    : 'text-white/20'
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] text-ash">
            {product.rating} ({product.reviews.toLocaleString()})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-medium text-white">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-ash line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <ChevronRight className="w-4 h-4 text-ash group-hover:text-lumina group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </div>
    </div>
  )
}

export default function SmartStore() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null)
  const { products } = useProducts()
  const { totalItems, setIsOpen } = useCart()
  const navigate = useNavigate()

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll('.product-card')
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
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
  }, [activeCategory])

  return (
    <>
      <section
        id="store"
        ref={sectionRef}
        className="relative w-full py-24 md:py-32 bg-void z-20"
      >
        <div className="w-full px-6 lg:px-12 xl:px-20">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-6">
              <ShoppingCart className="w-3.5 h-3.5 text-lumina" />
              <span className="text-xs font-mono uppercase tracking-widest text-ash">
                Smart Store
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-light text-white mb-4 tracking-tight">
              Upgrade Your Home
            </h2>
            <p className="text-ash text-base md:text-lg max-w-xl mx-auto">
              Premium smart devices curated for the SmartNest ecosystem. Seamless integration, zero configuration.
            </p>
          </div>

          {/* Category Filter + Cart + Admin */}
          <div className="flex items-center justify-center gap-2 md:gap-3 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-lumina/20 text-lumina border border-lumina/40'
                    : 'text-ash border border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
            <button
              onClick={() => setIsOpen(true)}
              className="px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider text-ash border border-white/10 hover:border-lumina/40 hover:text-lumina transition-all flex items-center gap-1.5"
            >
              <ShoppingCart className="w-3 h-3" />
              Cart ({totalItems})
            </button>
            <button
              onClick={() => navigate('/admin')}
              className="px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider text-ash border border-dashed border-white/20 hover:border-lumina/40 hover:text-lumina transition-all flex items-center gap-1.5"
            >
              <Settings className="w-3 h-3" />
              Admin
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <button className="px-8 py-3.5 bg-transparent border border-lumina/40 text-lumina hover:bg-lumina/10 rounded-md text-sm font-medium transition-all duration-300 inline-flex items-center gap-2">
              View All Products
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <ProductDetail
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}
