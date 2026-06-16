import { useState } from 'react'
import {
  Compass,
  MapPin,
  Calendar,
  Users,
  ChevronRight,
  Star,
  Award,
  ShieldCheck,
  Activity,
  Coffee,
  Sparkles,
  CheckCircle2,
  Heart,
  TrendingUp,
  Clock,
  ArrowRight
} from 'lucide-react'
import Navbar from './Layout/Navbar'
import Hero from './Components/Home/Hero'
import About from './Components/Home/About'
import OurCottages from './Components/Home/OurCottages'
import Attractions from './Components/Home/Attractions'
import Footer from './Layout/Footer'

// Define the cape data
const CAPES_DATA = {
  raoul: {
    name: "Cape Raoul",
    tagline: "Dramatic Columnar Cliffs & Swirling Seas",
    description: "Famous for its organ-pipe dolerite columns that rise majestically from the ocean. Cape Raoul offers panoramic views of the rugged southern coastline, Storm Bay, and the vast Southern Ocean.",
    distance: "14 km",
    duration: "5 hours",
    difficulty: "Medium",
    highlights: ["Organ-pipe Column Formations", "Fur Seal Colony Lookouts", "Storm Bay Panoramic Views"],
    bgGradient: "from-emerald-900/60 to-slate-900/80"
  },
  pillar: {
    name: "Cape Pillar",
    tagline: "The Southern Hemisphere's Tallest Sea Cliffs",
    description: "Prepare to be awed by vertical cliffs standing 300 meters above the sea. Cape Pillar showcases some of the most dramatic coastal geology in the world, facing the wild winds of the Southern Ocean.",
    distance: "16 km",
    duration: "6 hours",
    difficulty: "Challenging",
    highlights: ["300m Vertical Sea Cliffs", "Tasman Island Views", "The Blade Ridge Structure"],
    bgGradient: "from-sky-900/60 to-slate-900/80"
  },
  hauy: {
    name: "Cape Hauy",
    tagline: "Rugged Coastlines & World-Class Sea Stacks",
    description: "A thrilling hike descending steep stone steps to reach a narrow ridge. Here, you'll witness the famous 'Totem Pole' and 'Candlestick' sea stacks, a magnet for extreme rock climbers worldwide.",
    distance: "8.8 km",
    duration: "4 hours",
    difficulty: "Medium",
    highlights: ["The Totem Pole & Candlestick", "Deep Coastal Chasm Lookouts", "Steep Stone Stair Challenges"],
    bgGradient: "from-teal-900/60 to-slate-900/80"
  }
}

// Booking package options
const PACKAGES = [
  {
    id: "self-guided",
    name: "Signature Eco-Hike",
    basePrice: 495,
    description: "Standard self-guided package with lodge access, gear transfers, and national park passes.",
    features: ["Standard cabin stay", "Eco-shuttle transfers", "Detailed route maps & GPS", "Chef-prepared trail snacks"]
  },
  {
    id: "signature-lodge",
    name: "Premium Lodge Retreat",
    basePrice: 895,
    description: "Stay in our architecturally designed glass cabins with fully catered gourmet dining.",
    features: ["Private glass-front cabin", "Premium hot showers & amenities", "3-course gourmet dining nightly", "Premium local wine pairings"]
  },
  {
    id: "luxury-exclusive",
    name: "Ultra-Luxe Helicopter Escape",
    basePrice: 1650,
    description: "Ultimate exclusive experience with aerial transit, private guides, and bespoke spa access.",
    features: ["Scenic helicopter arrivals", "Dedicated private guide", "Exclusive spa & hot tub access", "Tailored chef dining & premium bar"]
  }
]

function App() {
  const [selectedCape, setSelectedCape] = useState('raoul')
  const [activePackage, setActivePackage] = useState('signature-lodge')
  const [nights, setNights] = useState(3)
  const [guests, setGuests] = useState(2)
  const [addons, setAddons] = useState({
    helicopter: false,
    massage: false,
    wine: false
  })

  // Estimate calculations
  const selectedPkg = PACKAGES.find(p => p.id === activePackage) || PACKAGES[0]
  const baseCost = selectedPkg.basePrice * nights * guests
  const addonCost =
    (addons.helicopter ? 450 * guests : 0) +
    (addons.massage ? 180 * guests : 0) +
    (addons.wine ? 95 * nights : 0)

  const totalCost = baseCost + addonCost

  const toggleAddon = (key) => {
    setAddons(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="min-h-screen bg-brand-950 text-brand-50 flex flex-col font-sans selection:bg-brand-500 selection:text-white">



      {/* Header */}
      {/* <header className="sticky top-0 z-50 backdrop-blur-md bg-brand-950/70 border-b border-brand-900/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-brand-500 to-emerald-400 p-2.5 rounded-xl shadow-lg shadow-brand-500/10">
              <Compass className="h-6 w-6 text-brand-950 animate-pulse" />
            </div>
            <div>
              <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-white block">THREE CAPES</span>
              <span className="text-[10px] tracking-[0.25em] text-brand-400 uppercase block -mt-1 font-semibold">Luxury Eco Lodge</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-200">
            <a href="#about" className="hover:text-brand-400 transition-colors duration-200">The Experience</a>
            <a href="#capes" className="hover:text-brand-400 transition-colors duration-200">Explore Capes</a>
            <a href="#planner" className="hover:text-brand-400 transition-colors duration-200">Cost Estimator</a>
            <a href="#features" className="hover:text-brand-400 transition-colors duration-200">Amenities</a>
          </nav>

          <div>
            <a
              href="#planner"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-brand-950 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/20"
            >
              Book Escape
            </a>
          </div>
        </div>
      </header> */}
      <Navbar />

      {/* Hero Section */}
      {/* <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      
        <div className="absolute inset-0 z-0">
          <img
            src="/three_capes_hero.png"
            alt="Three Capes Luxury Lodge"
            className="w-full h-full object-cover scale-105 animate-fade-in"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-transparent to-brand-950/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-24 grid md:grid-cols-12 gap-8 items-center w-full">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-900/90 border border-brand-800/80 text-xs font-medium text-brand-300">
              <MapPin className="h-3.5 w-3.5 text-brand-400" />
              <span>Tasman Peninsula, Australia</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.15] tracking-tight">
              Where the Wild Sea <br />
              <span className="bg-gradient-to-r from-brand-300 via-brand-100 to-emerald-300 bg-clip-text text-transparent italic">
                Meets Pure Luxury
              </span>
            </h1>

            <p className="text-brand-200 text-base sm:text-lg max-w-xl font-light leading-relaxed">
              Ascend towering sea cliffs, hike amongst ancient rainforests, and retreat to private eco-cabins overlooking the edge of the Earth. A breathtaking 4-day odyssey on Tasmania's legendary coastline.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#planner"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-400 text-brand-950 font-semibold rounded-full shadow-lg shadow-brand-500/20 hover:shadow-brand-500/30 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Estimate Stay Cost
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#capes"
                className="inline-flex items-center justify-center px-8 py-4 border border-brand-800 hover:border-brand-600 bg-brand-900/30 hover:bg-brand-900/60 backdrop-blur-sm text-white font-semibold rounded-full transition-all duration-300"
              >
                Discover The Capes
              </a>
            </div>

        
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-brand-900/80 max-w-lg">
              <div>
                <span className="block font-serif text-3xl font-bold text-white">4 Days</span>
                <span className="text-xs text-brand-400 font-medium tracking-wider uppercase">Scenic Route</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-bold text-white">300m</span>
                <span className="text-xs text-brand-400 font-medium tracking-wider uppercase">Sea Cliffs</span>
              </div>
              <div>
                <span className="block font-serif text-3xl font-bold text-white">100%</span>
                <span className="text-xs text-brand-400 font-medium tracking-wider uppercase">Eco-Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      <Hero />
      <About />
      <OurCottages />
      <Attractions />
      <Footer />


    </div>
  )
}

export default App
