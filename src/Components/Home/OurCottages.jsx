import { Waves, Flower, Utensils, Wifi, Laptop, Car, PawPrint, Tv, ShieldAlert, Sparkles, WashingMachine } from 'lucide-react';
import property1 from '../../assets/prop4.jpg';
import property2 from '../../assets/prop3.jpg';


export default function OurCottages() {
  const cottages = [
    {
      id: "cottage1",
      name: "Blue Rose Cottage",
      tagline: "Cozy & Romantic Oceanfront Escape",
      description: "A charming, single-family getaway perfect for couples or smaller families. Nestled on the bluff with private access to the sandy beach and stunning 180° views of Netarts Bay.",
      sleeps: "Sleeps 4 - 6",
      image: property1,
      amenities: [
        { name: "Bay view", icon: Waves },
        { name: "Garden view", icon: Flower },
        { name: "Beach access – Beachfront", icon: Waves },
        { name: "Kitchen", icon: Utensils },
        { name: "Wifi", icon: Wifi },
        { name: "Dedicated workspace", icon: Laptop },
        { name: "Free parking on premises", icon: Car },
        { name: "Pets allowed", icon: PawPrint },
        { name: "30-inch HDTV with cable/satellite TV, Netflix", icon: Tv },
        // { name: "Carbon monoxide alarm", icon: ShieldAlert, unavailable: true }
      ]
    },
    {
      id: "cottage2",
      name: "Eden's Garden Cottage",
      tagline: "Spacious Oceanfront Family Sanctuary",
      description: "A larger, double-story retreat surrounded by beautiful coastal gardens. Designed for larger gatherings and family reunions with plenty of room and multiple viewing decks.",
      sleeps: "Sleeps up to 12",
      image: property2,
      amenities: [
        { name: "Bay view", icon: Waves },
        { name: "Courtyard view", icon: Flower },
        { name: "Private beach access – Beachfront", icon: Waves },
        { name: "Kitchen", icon: Utensils },
        { name: "Wifi", icon: Wifi },
        { name: "Free parking on premises", icon: Car },
        { name: "Pets allowed", icon: PawPrint },
        { name: "HDTV with Amazon Prime Video, Netflix, Roku", icon: Tv },
        { name: "Washing machine", icon: WashingMachine }, // using Laptop/other icon as fallback if WashingMachine is not loaded
        // { name: "Carbon monoxide alarm", icon: ShieldAlert, unavailable: true }
      ]
    }
  ];

  return (
    <section id="cottages" className="py-24 bg-brand-950 border-t border-brand-900/50 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-500/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-950/40 border border-accent-800/60 text-xs font-semibold uppercase tracking-[0.2em] text-accent-400">
            <Sparkles className="h-3 w-3 text-accent-400" />
            <span>Accommodation options</span>
          </span>
          <h2
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight leading-tight">
            Our Coastal Cottages
          </h2>
          <p className="text-brand-300 font-light leading-relaxed max-w-2xl mx-auto">
            Choose between our two side-by-side oceanfront cottages, or book them both together for larger group gatherings.
          </p>
        </div>

        {/* Cottages Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {cottages.map((cottage) => (
            <div
              key={cottage.id}
              id={cottage.id}
              className="flex flex-col rounded-3xl overflow-hidden border border-brand-900/50 bg-brand-900/90 backdrop-blur-md hover:border-accent-500/30 transition-all duration-300 shadow-xl"
            >
              {/* Cottage Image */}
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={cottage.image}
                  alt={cottage.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-980 via-transparent to-transparent"></div>

                {/* Floating details */}
                {/* <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-950/80 backdrop-blur-md border border-brand-800 text-xs font-semibold text-brand-300">
                  {cottage.sleeps}
                </div> */}
              </div>

              {/* Cottage Details */}
              <div className="p-8 flex-1 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-accent-400 font-semibold">{cottage.tagline}</span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-black">{cottage.name}</h3>
                  </div>
                  <p className="text-xl text-brand-200 font-light leading-relaxed">
                    {cottage.description}
                  </p>
                </div>

                {/* Amenities List */}
                <div className="space-y-4 border-t border-brand-900/40 pt-6">
                  <h4 className="text-xl uppercase tracking-wider text-accent-400 font-semibold">What this place offers</h4>
                  <div className="grid sm:grid-cols-1 gap-y-6 gap-x-6">
                    {cottage.amenities.map((amenity, index) => {
                      const IconComponent = amenity.icon;
                      return (
                        <div
                          key={index}
                          className={`flex items-center gap-3 text-sm transition-all duration-200 ${amenity.unavailable
                            ? 'line-through text-brand-600/70 select-none opacity-40 decoration-brand-600'
                            : 'text-brand-100 hover:text-black'
                            }`}
                        >
                          <IconComponent className={`h-6 w-6 shrink-0 ${amenity.unavailable ? 'text-brand-800' : 'text-accent-400'}`} />
                          <span className="font-light text-xl">{amenity.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Booking Call-to-action */}
                <div className="pt-4 border-t border-brand-900/40">
                  <a
                    href="#planner"
                    className="w-full inline-flex items-center justify-center py-3.5 px-6 rounded-xl bg-[#402101] hover:bg-accent-800 text-white font-bold uppercase text-xs tracking-wider transition-all duration-300 shadow-md hover:shadow-accent-500/20"
                  >
                    Check Availability
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
