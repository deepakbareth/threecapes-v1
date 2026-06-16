import { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import image1 from "../../assets/prop1.jpg"
import image2 from "../../assets/prop2.jpg"

export default function CottageSpotlight() {
    const cottageImages = [
        image1,
        image2
    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === cottageImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 6000); // 6000ms = 6 seconds

        return () => clearInterval(interval);
    }, [cottageImages.length]);

    return (
        <div className="lg:col-span-5 space-y-7">
            <div className="relative group rounded-3xl overflow-hidden border border-brand-800/80 bg-brand-900/90 backdrop-blur-md shadow-sm p-4">

                {/* Image Container with Crossfade */}
                <div className="relative aspect-[5/3] rounded-2xl overflow-hidden bg-brand-950">
                    {cottageImages.map((imgSrc, index) => (
                        <img
                            key={index}
                            src={imgSrc}
                            alt={`Ocean front cottage view ${index + 1}`}
                            // YAHAN CHANGE HAI: duration-1000 ease-in-out add kiya hai ekdum smooth fade ke liye
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${currentImageIndex === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
                                }`}
                        />
                    ))}

                    {/* <div className="absolute inset-0 z-20 bg-gradient-to-t from-brand-950 via-brand-950/90 to-transparent pointer-events-none"></div> */}

                    {/* Floating location badge */}
                    {/* <div className="absolute z-30 top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-950/80 backdrop-blur-md border border-brand-800 text-[10px] uppercase tracking-wider font-semibold text-brand-300">
                        <MapPin className="h-3.5 w-3.5 text-brand-400" />
                        <span>Netarts Ocean front</span>
                    </div> */}
                </div>

                {/* Card info (Updated to match the images) */}
                <div className="px-6 py-5 space-y-2 relative z-30">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] tracking-[0.2em] font-semibold text-accent-400 uppercase">Featured Lodging</span>

                    </div>
                    <h3 className="font-serif text-2xl font-bold text-black">The Evergreen Cabins</h3>
                    <p className="text-sm text-brand-200 font-light leading-relaxed">
                        Cozy, nature-immersed cottages nestled deep within lush coastal foliage. Featuring spacious outdoor wooden decks perfect for morning coffees, surrounded by towering pines and the calming sounds of nature.
                    </p>
                </div>
            </div>

            {/* Quick Stats banner */}
            <div className="grid grid-cols-1 gap-4">
                <div className="p-5 rounded-2xl w-full bg-brand-900/90 border border-brand-900/90 text-center transition-colors hover:bg-brand-900/30">
                    <span className="block font-serif text-2xl font-bold text-accent-400">100%</span>
                    <span className="text-[10px] text-brand-400 uppercase tracking-widest font-semibold">Eco-Sustainable</span>
                </div>
            </div>
        </div>
    );
}