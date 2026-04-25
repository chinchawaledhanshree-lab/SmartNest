import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

export interface ProductData {
  id: string
  name: string
  tagline: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  image: string
  category: string
  badge?: string
  features: string[]
}

const defaultProducts: ProductData[] = [
  {
    id: 'smart-bulb',
    name: 'Lumina Smart Bulb Pro',
    tagline: '16M colors · Voice control · Energy efficient',
    price: 2499,
    originalPrice: 3299,
    rating: 4.8,
    reviews: 2341,
    image: '/products/smart-bulb.jpg',
    category: 'Lighting',
    badge: 'Trending',
    features: ['16M Colors', 'Voice Control', '9W LED'],
  },
  {
    id: 'smart-plug',
    name: 'PowerLink Smart Plug',
    tagline: 'Remote control · Energy monitoring · Schedule',
    price: 1699,
    rating: 4.6,
    reviews: 1823,
    image: '/products/smart-plug.jpg',
    category: 'Essential',
    badge: 'Best Seller',
    features: ['Energy Monitor', 'Timer', 'Voice'],
  },
  {
    id: 'security-camera',
    name: 'Sentinel Cam 360',
    tagline: '4K · Night vision · AI detection · Cloud storage',
    price: 12499,
    originalPrice: 16499,
    rating: 4.9,
    reviews: 3156,
    image: '/products/security-camera.jpg',
    category: 'Security',
    badge: 'Top Rated',
    features: ['4K Video', 'Night Vision', 'AI Detection'],
  },
  {
    id: 'smart-thermostat',
    name: 'ClimateIQ Pro',
    tagline: 'Auto-learning · Room sensors · Energy savings',
    price: 20999,
    rating: 4.7,
    reviews: 1287,
    image: '/products/smart-thermostat.jpg',
    category: 'Climate',
    features: ['Auto-Learn', 'Sensors', '20% Savings'],
  },
  {
    id: 'smart-speaker',
    name: 'EchoSphere Speaker',
    tagline: '360° sound · Built-in hub · Voice assistant',
    price: 8299,
    originalPrice: 10799,
    rating: 4.5,
    reviews: 4521,
    image: '/products/smart-speaker.jpg',
    category: 'Audio',
    badge: 'Popular',
    features: ['360° Sound', 'Smart Hub', 'Multi-room'],
  },
  {
    id: 'smart-lock',
    name: 'Fortress BioLock',
    tagline: 'Fingerprint · Keypad · App unlock · Auto-lock',
    price: 16499,
    rating: 4.8,
    reviews: 987,
    image: '/products/smart-lock.jpg',
    category: 'Security',
    badge: 'New',
    features: ['Fingerprint', 'Keypad', 'Auto-Lock'],
  },
  {
    id: 'motion-sensor',
    name: 'Guardian Motion Sensor',
    tagline: 'Instant alerts · Wide coverage · 2-year battery',
    price: 2099,
    rating: 4.4,
    reviews: 3421,
    image: '/products/motion-sensor.jpg',
    category: 'Essential',
    features: ['Wide Angle', '2Y Battery', 'Instant Alert'],
  },
  {
    id: 'smart-hub',
    name: 'NestCore Hub X1',
    tagline: 'Central command · All protocols · 7″ touchscreen',
    price: 24999,
    originalPrice: 28999,
    rating: 4.9,
    reviews: 765,
    image: '/products/smart-hub.jpg',
    category: 'Hub',
    badge: 'Flagship',
    features: ['7" Touch', 'Matter', 'Zigbee', 'Z-Wave'],
  },
  {
    id: 'air-purifier',
    name: 'PureAire Smart Purifier',
    tagline: 'HEPA H13 · PM2.5 monitor · Auto mode · App control',
    price: 14999,
    originalPrice: 18999,
    rating: 4.7,
    reviews: 1567,
    image: '/products/air-purifier.jpg',
    category: 'Climate',
    badge: 'Popular',
    features: ['HEPA H13', 'PM2.5 Monitor', 'Auto Mode'],
  },
  {
    id: 'alexa',
    name: 'Amazon Alexa Echo Gen 5',
    tagline: 'Voice control · Smart home hub · Music streaming',
    price: 6699,
    originalPrice: 8299,
    rating: 4.6,
    reviews: 8932,
    image: '/products/alexa.jpg',
    category: 'Audio',
    badge: 'Trending',
    features: ['Voice Hub', 'Music', 'Skills'],
  },
  {
    id: 'smart-switch',
    name: 'TouchPanel Voice Switch',
    tagline: 'Touch control · Voice command · Glass panel · Dimmer',
    price: 2899,
    originalPrice: 3699,
    rating: 4.5,
    reviews: 2134,
    image: '/products/smart-switch.jpg',
    category: 'Essential',
    badge: 'New',
    features: ['Touch', 'Voice', 'Dimmer', 'Glass'],
  },
  {
    id: 'video-doorbell',
    name: 'VistaBell Pro',
    tagline: '2K video · Two-way talk · Night vision · Motion alert',
    price: 9999,
    originalPrice: 13299,
    rating: 4.8,
    reviews: 4532,
    image: '/products/video-doorbell.jpg',
    category: 'Security',
    badge: 'Best Seller',
    features: ['2K Video', 'Two-Way', 'Motion Alert'],
  },
  {
    id: 'mesh-router',
    name: 'NetStream Mesh X3',
    tagline: 'Tri-band · Whole home · 6,500 sq ft · AI optimization',
    price: 15999,
    originalPrice: 20699,
    rating: 4.7,
    reviews: 3210,
    image: '/products/mesh-router.jpg',
    category: 'Hub',
    features: ['Tri-Band', '6500 sq ft', 'AI Optimize'],
  },
  {
    id: 'smart-tv',
    name: 'VisionX OLED 55" 4K',
    tagline: 'OLED display · Ambient mode · Voice remote · Smart apps',
    price: 107999,
    originalPrice: 124499,
    rating: 4.9,
    reviews: 5671,
    image: '/products/smart-tv.jpg',
    category: 'Entertainment',
    badge: 'Flagship',
    features: ['OLED 4K', 'Ambient', 'Voice Remote'],
  },
  {
    id: 'robot-vacuum',
    name: 'CleanBot X5 Pro',
    tagline: 'LiDAR mapping · Mop + vacuum · Self-empty · App schedule',
    price: 37499,
    originalPrice: 49699,
    rating: 4.7,
    reviews: 3890,
    image: '/products/robot-vacuum.jpg',
    category: 'Appliances',
    badge: 'Trending',
    features: ['LiDAR', 'Mop+Vac', 'Self-Empty'],
  },
  {
    id: 'smart-coffee-maker',
    name: 'BrewMaster Smart',
    tagline: 'App scheduling · Grinder built-in · Temperature control · LED',
    price: 20999,
    originalPrice: 27399,
    rating: 4.6,
    reviews: 1245,
    image: '/products/smart-coffee-maker.jpg',
    category: 'Appliances',
    badge: 'New',
    features: ['App Schedule', 'Grinder', 'Temp Control'],
  },
  {
    id: 'smart-fridge',
    name: 'CoolStream Smart Fridge',
    tagline: '21.5" touchscreen · Food inventory · Recipe AI · Camera',
    price: 207999,
    originalPrice: 249499,
    rating: 4.8,
    reviews: 876,
    image: '/products/smart-fridge.jpg',
    category: 'Appliances',
    badge: 'Top Rated',
    features: ['21.5" Touch', 'Inventory', 'Recipe AI'],
  },
  {
    id: 'smart-ac',
    name: 'ArcticBreeze Smart AC',
    tagline: 'Inverter · App control · Sleep mode · Energy saving',
    price: 49999,
    originalPrice: 62499,
    rating: 4.5,
    reviews: 2341,
    image: '/products/smart-ac.jpg',
    category: 'Climate',
    badge: 'Popular',
    features: ['Inverter', 'App Control', 'Sleep Mode'],
  },
  {
    id: 'dough-maker',
    name: 'MixMaster Pro All-in-One',
    tagline: 'Dough maker · Mixer · Grinder · Timer · 12 speeds · App recipes',
    price: 28999,
    originalPrice: 37499,
    rating: 4.8,
    reviews: 1876,
    image: '/products/dough-maker.jpg',
    category: 'Kitchen',
    badge: 'New',
    features: ['Dough Maker', '12 Speeds', 'App Recipes', 'Timer'],
  },
  {
    id: 'electric-mixer',
    name: 'HandBlend Electric Mixer',
    tagline: '7 speeds · Turbo boost · Stainless beaters · Easy clean',
    price: 4199,
    originalPrice: 5799,
    rating: 4.6,
    reviews: 5432,
    image: '/products/electric-mixer.jpg',
    category: 'Kitchen',
    badge: 'Best Seller',
    features: ['7 Speeds', 'Turbo', 'Easy Clean'],
  },
  {
    id: 'smart-blender',
    name: 'BlendSmart Pro',
    tagline: 'App control · Pulse mode · Ice crush · Auto-clean · Timer',
    price: 10799,
    originalPrice: 14899,
    rating: 4.7,
    reviews: 3121,
    image: '/products/smart-blender.jpg',
    category: 'Kitchen',
    badge: 'Popular',
    features: ['App Control', 'Ice Crush', 'Auto-Clean'],
  },
  {
    id: 'smart-microwave',
    name: 'WaveChef Smart Oven',
    tagline: 'Voice control · Auto menus · Sensor cooking · App recipes',
    price: 24999,
    originalPrice: 33199,
    rating: 4.5,
    reviews: 2109,
    image: '/products/smart-microwave.jpg',
    category: 'Kitchen',
    badge: 'Trending',
    features: ['Voice Control', 'Sensor Cook', 'Auto Menu'],
  },
  {
    id: 'smart-washing-machine',
    name: 'AquaWash Smart Washer',
    tagline: 'AI fabric care · App control · Steam wash · Quiet motor',
    price: 66499,
    originalPrice: 82999,
    rating: 4.8,
    reviews: 3421,
    image: '/products/smart-washing-machine.jpg',
    category: 'Machines',
    badge: 'Popular',
    features: ['AI Fabric', 'Steam Wash', 'Quiet Motor'],
  },
  {
    id: 'smart-dishwasher',
    name: 'SparkleClean Smart DW',
    tagline: 'Auto detergent · App control · Quick wash · Energy A+++',
    price: 57999,
    originalPrice: 74699,
    rating: 4.7,
    reviews: 1876,
    image: '/products/smart-dishwasher.jpg',
    category: 'Machines',
    badge: 'Best Seller',
    features: ['Auto Detergent', 'Quick Wash', 'A+++ Energy'],
  },
  {
    id: 'smart-dryer',
    name: 'DryPro Smart Dryer',
    tagline: 'Heat pump · Sensor dry · Wrinkle free · App control',
    price: 53999,
    originalPrice: 70499,
    rating: 4.6,
    reviews: 2134,
    image: '/products/smart-dryer.jpg',
    category: 'Machines',
    badge: 'New',
    features: ['Heat Pump', 'Sensor Dry', 'Wrinkle Free'],
  },
  {
    id: 'smart-water-heater',
    name: 'HotStream Smart Heater',
    tagline: 'Tankless · Instant hot · App timer · Energy saving',
    price: 28999,
    originalPrice: 41499,
    rating: 4.5,
    reviews: 1654,
    image: '/products/smart-water-heater.jpg',
    category: 'Machines',
    badge: 'Trending',
    features: ['Tankless', 'Instant Hot', 'App Timer'],
  },
  {
    id: 'wireless-doorbell',
    name: 'RingBell Wireless Pro',
    tagline: 'Battery · 2K video · Two-way talk · Night vision · No wiring',
    price: 8999,
    originalPrice: 11999,
    rating: 4.7,
    reviews: 4521,
    image: '/products/wireless-doorbell.jpg',
    category: 'Wireless',
    badge: 'Popular',
    features: ['Battery', '2K Video', 'No Wiring'],
  },
  {
    id: 'wireless-camera',
    name: 'FlexCam Wireless Outdoor',
    tagline: 'Battery · Solar ready · 1080p · Magnetic mount · Weatherproof',
    price: 7499,
    originalPrice: 9999,
    rating: 4.6,
    reviews: 3210,
    image: '/products/wireless-camera.jpg',
    category: 'Wireless',
    badge: 'Trending',
    features: ['Battery', 'Solar Ready', 'Weatherproof'],
  },
  {
    id: 'smart-garage',
    name: 'GarageLink Smart Opener',
    tagline: 'WiFi · App control · Auto-close · Voice · Camera',
    price: 12499,
    originalPrice: 16499,
    rating: 4.5,
    reviews: 1876,
    image: '/products/smart-garage.jpg',
    category: 'Wireless',
    badge: 'New',
    features: ['WiFi', 'Auto-Close', 'Camera'],
  },
  {
    id: 'wireless-smoke-detector',
    name: 'SafeSense Wireless 2-in-1',
    tagline: 'Smoke + CO · Battery · App alerts · Self-test · No wiring',
    price: 3499,
    originalPrice: 4999,
    rating: 4.8,
    reviews: 5432,
    image: '/products/wireless-smoke-detector.jpg',
    category: 'Wireless',
    badge: 'Best Seller',
    features: ['Smoke+CO', 'App Alert', 'No Wiring'],
  },
  {
    id: 'wireless-sensor',
    name: 'GuardMate Door Sensor',
    tagline: 'Open/close alerts · Battery · Tiny · App · No wires',
    price: 1499,
    originalPrice: 2499,
    rating: 4.4,
    reviews: 8765,
    image: '/products/wireless-sensor.jpg',
    category: 'Wireless',
    badge: 'Popular',
    features: ['Tiny', 'Battery', 'No Wires'],
  },
  {
    id: 'wireless-floodlight',
    name: 'BeamGuard Floodlight Cam',
    tagline: 'Dual LED · Solar · 2K · Siren · Motion · Battery',
    price: 14999,
    originalPrice: 19999,
    rating: 4.7,
    reviews: 2341,
    image: '/products/wireless-floodlight.jpg',
    category: 'Wireless',
    badge: 'Top Rated',
    features: ['Dual LED', 'Solar', 'Siren'],
  },
  {
    id: 'wireless-lock',
    name: 'KeyFree Wireless Lock',
    tagline: 'Fingerprint · WiFi · App · Keypad · Battery · Auto-lock',
    price: 18499,
    originalPrice: 23999,
    rating: 4.6,
    reviews: 3121,
    image: '/products/wireless-lock.jpg',
    category: 'Wireless',
    badge: 'New',
    features: ['WiFi', 'Battery', 'Auto-Lock'],
  },
  {
    id: 'wireless-sprinkler',
    name: 'AquaSmart Sprinkler',
    tagline: 'Weather aware · 8 zones · App · WiFi · Water saving',
    price: 9999,
    originalPrice: 13499,
    rating: 4.5,
    reviews: 1654,
    image: '/products/wireless-sprinkler.jpg',
    category: 'Wireless',
    badge: 'Trending',
    features: ['Weather Aware', '8 Zones', 'Water Save'],
  },
]

interface ProductContextType {
  products: ProductData[]
  updatePrice: (id: string, newPrice: number) => void
  increasePrice: (id: string, amount: number) => void
  decreasePrice: (id: string, amount: number) => void
  resetPrices: () => void
}

const ProductContext = createContext<ProductContextType | null>(null)

const STORAGE_KEY = 'smartnest_product_prices'

function loadSavedPrices(): Record<string, number> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return null
}

function savePrices(prices: Record<string, number>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prices))
}

export function ProductProvider({ children }: { children: ReactNode }) {
  const savedPrices = loadSavedPrices()

  const [products, setProducts] = useState<ProductData[]>(() => {
    if (!savedPrices) return defaultProducts
    return defaultProducts.map((p) => ({
      ...p,
      price: savedPrices[p.id] ?? p.price,
    }))
  })

  const persistPrices = useCallback((updatedProducts: ProductData[]) => {
    const prices: Record<string, number> = {}
    updatedProducts.forEach((p) => { prices[p.id] = p.price })
    savePrices(prices)
  }, [])

  const updatePrice = useCallback((id: string, newPrice: number) => {
    const rounded = Math.max(1, Math.round(newPrice))
    setProducts((prev) => {
      const updated = prev.map((p) =>
        p.id === id ? { ...p, price: rounded } : p
      )
      persistPrices(updated)
      return updated
    })
  }, [persistPrices])

  const increasePrice = useCallback((id: string, amount: number) => {
    setProducts((prev) => {
      const updated = prev.map((p) =>
        p.id === id
          ? { ...p, price: Math.round(p.price + amount) }
          : p
      )
      persistPrices(updated)
      return updated
    })
  }, [persistPrices])

  const decreasePrice = useCallback((id: string, amount: number) => {
    setProducts((prev) => {
      const updated = prev.map((p) =>
        p.id === id
          ? { ...p, price: Math.max(1, Math.round(p.price - amount)) }
          : p
      )
      persistPrices(updated)
      return updated
    })
  }, [persistPrices])

  const resetPrices = useCallback(() => {
    setProducts(defaultProducts)
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return (
    <ProductContext.Provider
      value={{ products, updatePrice, increasePrice, decreasePrice, resetPrices }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts must be used within ProductProvider')
  return ctx
}
