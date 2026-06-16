import { Waves, Trees, Flame, Fish, Bird, Wind, Heart, Sparkles, MapPin, PawPrint } from 'lucide-react';
import image from "../../assets/about.jpg"
import CottageSpotlight from './CottageSpotlight';

export default function About() {
  const features = [
    {
      icon: Waves,
      title: "180° Ocean Views",
      description: "Wake up to panoramic, unobstructed horizons where the wild sky meets the roaring Southern Ocean."
    },
    {
      icon: Trees,
      title: "Wildlife Preserves & State Parks",
      description: "Step directly from your deck into pristine national parks and untouched nature conservation reserves."
    },
    {
      icon: Flame,
      title: "Beach-Side Decks with BBQs",
      description: "Enjoy private, spacious outdoor decks fully equipped for cooking and dining under the Southern stars."
    },
    {
      icon: Fish,
      title: "Clamming, Crabbing & Fishing",
      description: "Experience authentic coastal living with access to rich, bountiful local waters right at your doorstep."
    },
    {
      icon: Bird,
      title: "Seals, Whales & Coastal Birdlife",
      description: "Witness majestic marine mammals and vibrant bird species nesting along the spectacular sea cliffs."
    },
    {
      icon: Wind,
      title: "100% Smoke-Free Environment",
      description: "Breathe the crispest air on Earth in an environment completely committed to fresh air wellness."
    },
    {
      icon: PawPrint,
      title: "Pet-Friendly Accommodation",
      description: "Share the adventure with your beloved companions in our thoughtfully prepared pet-welcoming spaces."
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-950 border-t border-brand-900/50 relative overflow-hidden">
      {/* Background ambient lighting/glows */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-brand-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-950/40 border border-accent-800/60 text-xs font-semibold uppercase tracking-[0.2em] text-accent-400">
            <Sparkles className="h-3 w-3 text-accent-400" />
            <span>About</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight leading-tight">
            Make Yourself At Home in Our <br className="hidden sm:inline" />
            <span
              className="bg-black bg-clip-text text-transparent">
              Ocean Front Cottages
            </span>
          </h2>
          <p className="text-brand-300 font-light leading-relaxed max-w-2xl mx-auto">
            Nestled on the rugged edge of the Tasman Peninsula, our eco-designed cabins blend raw coastal wilderness with refined luxury, providing the perfect base for your coastal odyssey.
          </p>
        </div>

        {/* Layout Grid: Features & Spotlight Image */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left Side: Spotlight Card & Luxury Details */}
          {/* <div className="lg:col-span-5 space-y-8">
            <div className="relative group rounded-3xl overflow-hidden border border-brand-800/80 bg-brand-900/20 backdrop-blur-md shadow-2xl p-4">
              <div className="relative aspect-[5/3] rounded-2xl overflow-hidden">
                <img
                  src={image}
                  alt="Ocean front cottage"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/20 to-transparent"></div>

            
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-950/80 backdrop-blur-md border border-brand-800 text-[10px] uppercase tracking-wider font-semibold text-brand-300">
                  <MapPin className="h-3.5 w-3.5 text-brand-400" />
                  <span>Netarts, Oregon</span>
                </div>
              </div>

           
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-[0.2em] font-semibold text-brand-400 uppercase">Featured Lodging</span>
                  <div className="flex items-center gap-1 text-xs text-brand-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Available Year-Round
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">The Sentinel Cabin</h3>
                <p className="text-sm text-brand-200 font-light leading-relaxed">
                  Architect-designed cabins utilizing floor-to-ceiling glass fronts, sustainable materials, and private viewing decks positioned perfectly to catch the morning sea spray and sunsets.
                </p>
              </div>
            </div>

         
            <div className="grid grid-cols-1 gap-4">
              <div className="p-5 rounded-2xl w-full bg-brand-900/10 border border-brand-900/50 text-center transition-colors hover:bg-brand-900/30">
                <span className="block font-serif text-2xl font-bold text-white">100%</span>
                <span className="text-[10px] text-brand-400 uppercase tracking-widest font-semibold">Eco-Sustainable</span>
              </div>

            </div>
          </div> */}
          <CottageSpotlight />

          {/* Right Side: Features Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              // Make the 7th (last) item span both columns on small screens so it doesn't look orphaned
              const isLastItemOdd = index === features.length - 1 && features.length % 2 !== 0;

              return (
                <div
                  key={index}
                  className={`group p-6 rounded-2xl bg-brand-900/90 border border-brand-900/40 hover:border-brand-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/5 flex gap-4 items-start ${isLastItemOdd ? 'sm:col-span-2' : ''
                    }`}
                >
                  <div className="p-3 rounded-xl bg-brand-900/80 border border-brand-800/80 text-accent-400 group-hover:text-accent-500 group-hover:border-accent-500/30 transition-all duration-300 shrink-0">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-accent-400 group-hover:text-accent-500 transition-colors duration-200">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-brand-300 font-light leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}