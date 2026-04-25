import { X, Plus, Minus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, totalItems, totalPrice, clearCart } = useCart()

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      <div className="fixed right-0 top-0 h-full w-full max-w-md z-[70] bg-graphite border-l border-white/10 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-lumina" />
            <h2 className="text-lg font-medium text-white">Your Cart</h2>
            <span className="px-2 py-0.5 rounded-full bg-lumina/20 text-lumina text-xs font-mono">
              {totalItems}
            </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-ash hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-12 h-12 text-ash mx-auto mb-4" />
              <p className="text-ash text-sm">Your cart is empty</p>
              <p className="text-ash/60 text-xs mt-1">Add some smart devices!</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover bg-graphite" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-white truncate">{item.name}</h4>
                  <p className="text-xs text-lumina font-mono mt-1">₹{item.price.toLocaleString('en-IN')}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-ash hover:text-white transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-mono text-white w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-ash hover:text-white transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto w-6 h-6 rounded bg-red-500/10 flex items-center justify-center text-red-400 hover:bg-red-500/20 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-white/10 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ash">Subtotal</span>
              <span className="text-white font-mono">₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-ash">Shipping</span>
              <span className="text-signal font-mono">Free</span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              <span className="text-white font-medium">Total</span>
              <span className="text-xl font-mono text-lumina">₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
            <button className="w-full py-3 bg-lumina hover:bg-lumina/90 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
              Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={clearCart}
              className="w-full py-2 text-xs text-ash hover:text-red-400 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  )
}
