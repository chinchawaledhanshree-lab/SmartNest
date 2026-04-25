import { useEffect, useState } from 'react'
import { X, Star, ShoppingCart, Minus, Plus, Check, Truck, ShieldCheck, RotateCcw } from 'lucide-react'
import { useCart } from '../context/CartContext'
import type { ProductData } from '../context/ProductContext'

interface ProductDetailProps {
  product: ProductData | null
  onClose: () => void
}

export default function ProductDetail({ product, onClose }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (product) {
      setQuantity(1)
      setAdded(false)
    }
  }, [product])

  if (!product) return null

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <>
      <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-4 md:inset-12 lg:inset-20 z-[90] bg-graphite rounded-2xl border border-white/10 overflow-hidden flex flex-col md:flex-row">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="w-full md:w-1/2 h-64 md:h-full bg-void flex items-center justify-center p-8">
          <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain" />
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 p-6 md:p-10 overflow-y-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-lumina/20 text-lumina border border-lumina/30">
              {product.category}
            </span>
            {product.badge && (
              <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-signal/20 text-signal border border-signal/30">
                {product.badge}
              </span>
            )}
          </div>

          <h2 className="text-2xl md:text-3xl font-light text-white mb-2">{product.name}</h2>
          <p className="text-ash text-sm mb-4">{product.tagline}</p>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-lumina fill-lumina' : 'text-white/20'}`} />
              ))}
            </div>
            <span className="text-sm text-ash">{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-light text-white">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <span className="text-lg text-ash line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
            {product.originalPrice && (
              <span className="px-2 py-1 rounded bg-signal/20 text-signal text-xs font-mono">
                Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Features */}
          <div className="mb-6">
            <h4 className="text-xs font-mono uppercase tracking-wider text-ash mb-3">Key Features</h4>
            <div className="flex flex-wrap gap-2">
              {product.features.map((f) => (
                <span key={f} className="px-3 py-1.5 rounded-lg text-xs text-ash bg-white/5 border border-white/5">
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm text-ash">Quantity</span>
            <div className="flex items-center gap-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-ash hover:text-white transition-colors">
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-mono text-white w-6 text-center">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-ash hover:text-white transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-4 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 mb-6 ${
              added
                ? 'bg-signal/20 text-signal border border-signal/30'
                : 'bg-lumina hover:bg-lumina/90 text-white'
            }`}
          >
            {added ? <><Check className="w-4 h-4" /> Added to Cart</> : <><ShoppingCart className="w-4 h-4" /> Add to Cart — ₹{(product.price * quantity).toLocaleString('en-IN')}</>}
          </button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5">
              <Truck className="w-4 h-4 text-lumina" />
              <span className="text-[10px] text-ash text-center">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5">
              <ShieldCheck className="w-4 h-4 text-lumina" />
              <span className="text-[10px] text-ash text-center">2-Year Warranty</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-3 rounded-lg bg-white/5 border border-white/5">
              <RotateCcw className="w-4 h-4 text-lumina" />
              <span className="text-[10px] text-ash text-center">30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
