import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import prop1 from '../../assets/Attractions/a1.jpg';
import prop2 from '../../assets/Attractions/a2.jpg';
import prop3 from '../../assets/Attractions/a3.jpg';
import prop4 from '../../assets/Attractions/a4.jpg';
import prop5 from '../../assets/Attractions/a5.jpg';
import prop6 from '../../assets/Attractions/a6.jpg';

export default function Attractions() {
  const images = [prop2, prop3, prop4, prop5, prop6, prop1];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleItems(3);
      } else if (window.innerWidth >= 768) {
        setVisibleItems(2);
      } else {
        setVisibleItems(1);
      }
    };

    handleResize(); // Call on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Ensure currentIndex stays within valid bounds on resize
  useEffect(() => {
    const maxIndex = Math.max(0, images.length - visibleItems);
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [visibleItems, currentIndex, images.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, images.length - visibleItems) : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= images.length - visibleItems ? 0 : prev + 1));
  };

  const maxIndex = Math.max(0, images.length - visibleItems);

  return (
    <section id="attractions" className="py-24 bg-brand-950 border-t border-brand-900/50 relative overflow-hidden">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 rounded-full bg-brand-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header (Centered) */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-950/40 border border-accent-800/60 text-xs font-semibold uppercase tracking-[0.2em] text-accent-400">
            <Compass className="h-3 w-3 text-accent-400" />
            <span>Explore The Area</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-black tracking-tight leading-tight">
            Attractions
          </h2>
        </div>

        {/* Slider Wrapper with Absolute Navigation Arrows */}
        <div className="relative group/slider px-4">
          {/* Navigation Arrows (Absolute positioned on sides) */}
          <button
            onClick={handlePrev}
            className="absolute left-0 lg:-left-11 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full border border-accent-900/80 bg-brand-950/80 text-accent-300 hover:text-white hover:border-accent-500 hover:bg-accent-900 transition-all duration-300 shadow-lg backdrop-blur-md cursor-pointer opacity-100 lg:opacity-0 lg:group-hover/slider:opacity-100"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 lg:-right-6 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full border border-accent-900/80 bg-brand-950/80 text-accent-300 hover:text-white hover:border-accent-500 hover:bg-accent-900 transition-all duration-300 shadow-lg backdrop-blur-md cursor-pointer opacity-100 lg:opacity-0 lg:group-hover/slider:opacity-100"
            aria-label="Next slide"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Sliding Carousel Track */}
          <div className="relative overflow-hidden w-full -mx-3 px-2 py-10">
            <div
              className="flex transition-transform duration-500 ease-ou t"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleItems)}%)`
              }}
            >
              {images.map((imgSrc, index) => (
                <div
                  key={index}
                  className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-3"
                >
                  <div className="rounded-3xl overflow-hidden shadow-lg border border-brand-900/50 bg-brand-900/10 group aspect-[4/3] relative">
                    <img
                      src={imgSrc}
                      alt={`Attraction ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Subtle inner overlay for luxury feel */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slider Bottom Dots Indicators */}
        <div className="flex justify-center items-center gap-2 mt-10">
          {Array.from({ length: images.length - visibleItems + 1 }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${currentIndex === idx
                ? 'w-8 bg-accent-500'
                : 'w-2 bg-accent-800 hover:bg-accent-700'
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}