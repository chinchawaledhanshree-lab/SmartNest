import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  ArrowLeft,
  Plus,
  Minus,
  RotateCcw,
  DollarSign,
  Package,
  TrendingUp,
  TrendingDown,
  Save,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import { useProducts } from '../context/ProductContext'

const STEP_SMALL = 50
const STEP_MEDIUM = 500
const STEP_LARGE = 1000

export default function AdminPanel() {
  const { products, increasePrice, decreasePrice, updatePrice, resetPrices } =
    useProducts()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  const [bulkStep, setBulkStep] = useState<number>(STEP_SMALL)

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDirectEdit = (id: string, currentPrice: number) => {
    setEditingId(id)
    setEditValue(currentPrice.toFixed(2))
  }

  const saveEdit = (id: string) => {
    const val = parseFloat(editValue)
    if (!isNaN(val) && val > 0) {
      updatePrice(id, val)
    }
    setEditingId(null)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditValue('')
  }

  const totalProducts = products.length
  const avgPrice = products.reduce((sum, p) => sum + p.price, 0) / totalProducts
  const highestPrice = Math.max(...products.map((p) => p.price))
  const lowestPrice = Math.min(...products.map((p) => p.price))

  return (
    <div className="min-h-screen bg-void text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-void/90 backdrop-blur-2xl border-b border-white/5">
        <div className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-ash hover:text-white hover:bg-white/10 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-lumina to-cyan flex items-center justify-center">
                <SlidersHorizontal className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-base font-medium tracking-tight">
                  Admin Panel
                </h1>
                <p className="text-[11px] text-ash font-mono">
                  Price Management
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={resetPrices}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-wider text-ash border border-white/10 rounded-lg hover:text-white hover:border-white/20 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All
            </button>
            <button
              onClick={() => navigate('/store')}
              className="px-4 py-2 text-xs bg-lumina hover:bg-lumina/90 text-white rounded-lg transition-colors"
            >
              View Store
            </button>
          </div>
        </div>
      </header>

      <div className="w-full px-6 lg:px-12 xl:px-20 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-panel rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Package className="w-4 h-4 text-lumina" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-ash">
                Products
              </span>
            </div>
            <p className="text-2xl font-light">{totalProducts}</p>
          </div>
          <div className="glass-panel rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="w-4 h-4 text-signal" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-ash">
                Avg Price
              </span>
            </div>
            <p className="text-2xl font-light">₹{Math.round(avgPrice).toLocaleString('en-IN')}</p>
          </div>
          <div className="glass-panel rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-lavender" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-ash">
                Highest
              </span>
            </div>
            <p className="text-2xl font-light">₹{Math.round(highestPrice).toLocaleString('en-IN')}</p>
          </div>
          <div className="glass-panel rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-4 h-4 text-cyan" />
              <span className="text-[11px] font-mono uppercase tracking-wider text-ash">
                Lowest
              </span>
            </div>
            <p className="text-2xl font-light">₹{Math.round(lowestPrice).toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ash" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-ash focus:outline-none focus:border-lumina/50 transition-colors"
            />
          </div>

          {/* Step Size Selector */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-ash mr-1">
              Step:
            </span>
            {[STEP_SMALL, STEP_MEDIUM, STEP_LARGE].map((step) => (
              <button
                key={step}
                onClick={() => setBulkStep(step)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                  bulkStep === step
                    ? 'bg-lumina/20 text-lumina border border-lumina/40'
                    : 'text-ash border border-white/10 hover:text-white'
                }`}
              >
                ₹{step}
              </button>
            ))}
          </div>
        </div>

        {/* Product Table */}
        <div className="glass-panel rounded-2xl overflow-hidden">
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-[80px_1fr_140px_200px_100px] gap-4 px-6 py-4 border-b border-white/5 bg-white/[0.02]">
            <span className="text-[11px] font-mono uppercase tracking-wider text-ash">
              Image
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-ash">
              Product
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-ash text-center">
              Category
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-ash text-center">
              Price Control
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-ash text-right">
              Current
            </span>
          </div>

          {/* Product Rows */}
          <div className="divide-y divide-white/5">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="grid grid-cols-[60px_1fr] md:grid-cols-[80px_1fr_140px_200px_100px] gap-4 px-4 md:px-6 py-4 items-center hover:bg-white/[0.02] transition-colors"
              >
                {/* Image */}
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden bg-graphite/50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="min-w-0">
                  <h3 className="text-sm font-medium text-white truncate">
                    {product.name}
                  </h3>
                  <p className="text-[11px] text-ash mt-0.5 hidden sm:block">
                    {product.tagline}
                  </p>
                  <span className="inline-block md:hidden text-[10px] font-mono text-ash mt-1 px-2 py-0.5 rounded bg-white/5 border border-white/5">
                    {product.category}
                  </span>
                </div>

                {/* Category - hidden on mobile */}
                <div className="hidden md:flex justify-center">
                  <span className="text-xs text-ash px-3 py-1 rounded-full bg-white/5 border border-white/5">
                    {product.category}
                  </span>
                </div>

                {/* Price Controls */}
                <div className="col-span-2 md:col-span-1 flex items-center justify-between md:justify-center gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => decreasePrice(product.id, bulkStep)}
                      className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-ash hover:text-white hover:border-lumina/40 hover:bg-lumina/10 transition-all active:scale-95"
                      title={`Decrease by ₹${bulkStep}`}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>

                    {editingId === product.id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') saveEdit(product.id)
                            if (e.key === 'Escape') cancelEdit()
                          }}
                          className="w-20 px-2 py-1 bg-white/10 border border-lumina/40 rounded text-sm text-white text-center focus:outline-none"
                          autoFocus
                          step="0.01"
                          min="0.01"
                        />
                        <button
                          onClick={() => saveEdit(product.id)}
                          className="w-7 h-7 rounded bg-signal/20 text-signal flex items-center justify-center"
                        >
                          <Save className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() =>
                          handleDirectEdit(product.id, product.price)
                        }
                        className="min-w-[70px] px-2 py-1.5 rounded bg-white/5 border border-white/10 text-sm font-mono text-white hover:border-lumina/40 hover:bg-lumina/10 transition-all text-center"
                      >
                        ₹{Math.round(product.price).toLocaleString('en-IN')}
                      </button>
                    )}

                    <button
                      onClick={() => increasePrice(product.id, bulkStep)}
                      className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-ash hover:text-white hover:border-lumina/40 hover:bg-lumina/10 transition-all active:scale-95"
                      title={`Increase by ₹${bulkStep}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Current Price Display - desktop right column */}
                  <span className="hidden md:block text-sm font-mono text-signal text-right w-[80px]">
                    ₹{Math.round(product.price).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <Package className="w-8 h-8 text-ash mx-auto mb-3" />
              <p className="text-sm text-ash">No products found</p>
            </div>
          )}
        </div>

        {/* Bottom Tip */}
        <div className="mt-6 flex items-start gap-3 text-ash">
          <div className="w-5 h-5 rounded bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] text-lumina">i</span>
          </div>
          <p className="text-xs leading-relaxed">
            Use the + and − buttons to adjust prices by the selected step amount, or click the price directly to enter a custom value. Changes are saved automatically to localStorage.
          </p>
        </div>
      </div>
    </div>
  )
}
