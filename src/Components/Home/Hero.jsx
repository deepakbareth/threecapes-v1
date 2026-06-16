import { MapPin, ArrowRight } from 'lucide-react';
import banner from "../../assets/banner2.jpg";

export default function Hero() {
    return (
        <section className="relative overflow-hidden min-h-[90vh] flex items-center">

            {/* Background Image with Gradient Overlays */}
            <div className="absolute inset-0 z-0">
                <img
                    src={banner}
                    alt="Three Capes Luxury Lodge"
                    className="w-full h-full object-cover scale-105 animate-fade-in"
                />
                {/* Side gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/60 to-transparent"></div>

                {/* Bottom gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div> </div>

            {/* Hero Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-10 grid md:grid-cols-12 gap-8 items-center w-full">
                <div className="md:col-span-7 space-y-6">

                    {/* Location Tag */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-950/60 border border-accent-850/80 text-xs font-medium text-accent-300">
                        <MapPin className="h-3.5 w-3.5 text-accent-400" />
                        <span>Netarts, Oregon, USA</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                    </div>

                    {/* Main Headline */}
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.15] tracking-tight">
                        Where the Wild Sea <br />
                        <span className="bg-white bg-clip-text text-transparent ">
                            Meets Pure Luxury
                        </span>
                    </h1>

                    {/* Subheadline / Description */}
                    <p className="text-white text-base sm:text-lg max-w-xl font-light leading-relaxed">
                        Direct beach-access single-family vacation rental homes on the scenic Oregon coast, featuring spectacular views of the Pacific Ocean, Netarts Bay, and offshore islands.                    </p>

                    {/* Call to Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <a
                            href="#"
                            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#402101]  hover:bg-accent-800 text-white font-semibold rounded-full shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30 transition-all duration-300 transform hover:-translate-y-0.5"
                        >
                            Blue Rose
                            {/* <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" /> */}
                        </a>
                        <a
                            href="#"
                            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#402101]  hover:bg-accent-800 text-white font-semibold rounded-full shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30 transition-all duration-300 transform hover:-translate-y-0.5"
                        >
                            Eden's Garden
                        </a>
                    </div>

                    {/* Quick Metrics */}
                    <div className="grid grid-cols-3 gap-6 pt-10 border-t border-brand-900/80 max-w-lg">
                        <div>
                            <span className="block font-serif text-xl font-bold text-white">2 Cottages</span>
                            <span className="text-sm md:text-xs text-accent-300 font-medium tracking-wider uppercase">Blue Rose & Eden's Garden</span>
                        </div>
                        <div>
                            <span className="block font-serif text-xl font-bold text-white">Direct Path</span>
                            <span className="text-sm md:text-xs text-accent-300 font-medium tracking-wider uppercase">Beach Access</span>
                        </div>
                        <div>
                            <span className="block font-serif text-xl font-bold text-white">180° Views</span>
                            <span className="text-sm md:text-xs text-accent-300 font-medium tracking-wider uppercase">Ocean & Bay</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}