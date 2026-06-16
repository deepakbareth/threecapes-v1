//  {/* Capes Discovery Showcase */}
//       <section id="capes" className="py-24 bg-brand-950 border-t border-brand-900/50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
//             <span className="text-xs font-semibold tracking-[0.2em] text-brand-400 uppercase">THE SCENIC TRINITY</span>
//             <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">Explore the Three Majestic Capes</h2>
//             <p className="text-brand-300 font-light leading-relaxed">
//               Every day on the trail unveils a brand new Cape, each featuring its own unique micro-climate, towering geology, and spectacular Southern Ocean views.
//             </p>
//           </div>

//           {/* Switch tabs */}
//           <div className="flex justify-center p-1 bg-brand-900/40 border border-brand-800/50 rounded-full max-w-md mx-auto mb-12 backdrop-blur-sm">
//             {Object.keys(CAPES_DATA).map((key) => (
//               <button
//                 key={key}
//                 onClick={() => setSelectedCape(key)}
//                 className={`flex-1 py-3 px-4 rounded-full text-sm font-medium tracking-wide transition-all duration-300 uppercase ${selectedCape === key
//                   ? 'bg-brand-500 text-brand-950 font-bold shadow-md shadow-brand-500/10'
//                   : 'text-brand-200 hover:text-white'
//                   }`}
//               >
//                 {CAPES_DATA[key].name.split(' ')[1]}
//               </button>
//             ))}
//           </div>

//           {/* Cape Display Board */}
//           <div className="relative overflow-hidden rounded-3xl border border-brand-850 bg-gradient-to-b from-brand-900/30 to-brand-950/80 p-8 md:p-12 shadow-2xl">
//             {/* Visual background atmospheric glow */}
//             <div className={`absolute -right-24 -top-24 w-96 h-96 rounded-full bg-gradient-to-tr ${CAPES_DATA[selectedCape].bgGradient} opacity-25 blur-3xl transition-all duration-700`}></div>

//             <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">

//               {/* Left Details */}
//               <div className="md:col-span-7 space-y-6">
//                 <div className="space-y-2">
//                   <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">{CAPES_DATA[selectedCape].tagline}</span>
//                   <h3 className="font-serif text-3xl md:text-4xl font-bold text-white">{CAPES_DATA[selectedCape].name}</h3>
//                 </div>

//                 <p className="text-brand-200 leading-relaxed font-light text-base md:text-lg">
//                   {CAPES_DATA[selectedCape].description}
//                 </p>

//                 {/* Trail Specifications */}
//                 <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-brand-900/40 border border-brand-800/30">
//                   <div className="space-y-1">
//                     <span className="text-xs text-brand-400 font-medium block">Hike Distance</span>
//                     <div className="flex items-center gap-1.5">
//                       <TrendingUp className="h-4 w-4 text-brand-400" />
//                       <span className="text-sm font-semibold text-white">{CAPES_DATA[selectedCape].distance}</span>
//                     </div>
//                   </div>
//                   <div className="space-y-1">
//                     <span className="text-xs text-brand-400 font-medium block">Avg Duration</span>
//                     <div className="flex items-center gap-1.5">
//                       <Clock className="h-4 w-4 text-brand-400" />
//                       <span className="text-sm font-semibold text-white">{CAPES_DATA[selectedCape].duration}</span>
//                     </div>
//                   </div>
//                   <div className="space-y-1">
//                     <span className="text-xs text-brand-400 font-medium block">Difficulty</span>
//                     <div className="flex items-center gap-1.5">
//                       <Activity className="h-4 w-4 text-brand-400" />
//                       <span className="text-sm font-semibold text-white">{CAPES_DATA[selectedCape].difficulty}</span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Highlight Checkmarks */}
//                 <div className="space-y-3">
//                   <span className="text-xs font-semibold uppercase tracking-wider text-brand-300 block">Key Highlights</span>
//                   <div className="grid sm:grid-cols-2 gap-3">
//                     {CAPES_DATA[selectedCape].highlights.map((highlight, index) => (
//                       <div key={index} className="flex items-start gap-2.5">
//                         <CheckCircle2 className="h-4 w-4 text-brand-400 mt-0.5 shrink-0" />
//                         <span className="text-sm text-brand-200 font-light">{highlight}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Right Decorative Graphic Card */}
//               <div className="md:col-span-5">
//                 <div className="relative group rounded-2xl overflow-hidden aspect-video md:aspect-[4/3] border border-brand-800/50 shadow-lg">
//                   {/* Stylized background overlay depending on selected cape */}
//                   <div className={`absolute inset-0 bg-gradient-to-tr ${CAPES_DATA[selectedCape].bgGradient} flex flex-col justify-between p-8`}>
//                     <div className="flex justify-between items-start">
//                       <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/10">
//                         <Compass className="h-6 w-6 text-white" />
//                       </div>
//                       <span className="text-xs uppercase tracking-widest bg-emerald-500/20 text-emerald-300 font-semibold px-2.5 py-1 rounded-full border border-emerald-500/30">
//                         {CAPES_DATA[selectedCape].difficulty}
//                       </span>
//                     </div>

//                     <div className="space-y-2">
//                       <div className="text-xs font-semibold text-brand-200 tracking-wider">TASMAN NATIONAL PARK</div>
//                       <div className="font-serif text-2xl font-bold text-white">{CAPES_DATA[selectedCape].name} Lookout</div>
//                       <div className="text-[11px] text-brand-300 italic">Latitude: 43.2° S | Longitude: 147.9° E</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Interactive Booking & Cost Estimator */}
//       <section id="planner" className="py-24 bg-gradient-to-b from-brand-950 to-brand-900/40 relative">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-900/20 via-transparent to-transparent pointer-events-none"></div>

//         <div className="max-w-7xl mx-auto px-6 relative z-10">
//           <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
//             <span className="text-xs font-semibold tracking-[0.2em] text-brand-400 uppercase">PLAN YOUR JOURNEY</span>
//             <h2 className="font-serif text-3xl md:text-5xl font-bold text-white">Stay & Experience Planner</h2>
//             <p className="text-brand-300 font-light leading-relaxed">
//               Select your package level, fine-tune guest details, and customize your journey with luxury add-ons. Get an instant, transparent fee calculation.
//             </p>
//           </div>

//           <div className="grid lg:grid-cols-12 gap-8 items-start">

//             {/* Input Configuration Panel (Col-span 7) */}
//             <div className="lg:col-span-7 bg-brand-900/30 border border-brand-850 p-6 md:p-8 rounded-3xl backdrop-blur-md space-y-8">

//               {/* Step 1: Package Selector */}
//               <div className="space-y-4">
//                 <label className="text-xs uppercase tracking-wider text-brand-400 font-semibold block">1. Select Package Tier</label>
//                 <div className="grid sm:grid-cols-3 gap-4">
//                   {PACKAGES.map((pkg) => (
//                     <button
//                       key={pkg.id}
//                       onClick={() => setActivePackage(pkg.id)}
//                       className={`text-left p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-44 relative ${activePackage === pkg.id
//                         ? 'bg-brand-500/10 border-brand-500 shadow-md shadow-brand-500/5 text-white'
//                         : 'bg-brand-950/40 border-brand-850 hover:border-brand-800 text-brand-300'
//                         }`}
//                     >
//                       {activePackage === pkg.id && (
//                         <span className="absolute top-3 right-3 text-brand-400">
//                           <CheckCircle2 className="h-5 w-5 text-brand-500" />
//                         </span>
//                       )}

//                       <div className="space-y-1">
//                         <span className="text-sm font-semibold block">{pkg.name}</span>
//                         <span className="text-[11px] font-light leading-snug line-clamp-2">{pkg.description}</span>
//                       </div>

//                       <div className="pt-2 border-t border-brand-900/60 mt-auto">
//                         <span className="text-[10px] text-brand-400 uppercase block tracking-wider font-semibold">Base Price</span>
//                         <span className="text-xl font-bold font-serif text-white">${pkg.basePrice} <span className="text-xs font-sans font-light text-brand-400">/ night</span></span>
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Step 2: Slider Inputs */}
//               <div className="grid sm:grid-cols-2 gap-8">

//                 {/* Nights Slider */}
//                 <div className="space-y-4">
//                   <div className="flex justify-between items-center">
//                     <label className="text-xs uppercase tracking-wider text-brand-400 font-semibold">2. Duration of Stay</label>
//                     <span className="text-sm font-semibold text-emerald-400 bg-brand-900/60 px-3 py-1 rounded-full border border-brand-800">{nights} Nights</span>
//                   </div>
//                   <input
//                     type="range"
//                     min="1"
//                     max="7"
//                     value={nights}
//                     onChange={(e) => setNights(Number(e.target.value))}
//                     className="w-full h-1.5 bg-brand-950 rounded-lg appearance-none cursor-pointer accent-brand-500"
//                   />
//                   <div className="flex justify-between text-[10px] text-brand-400 font-semibold px-1">
//                     <span>1 Night</span>
//                     <span>3 Nights</span>
//                     <span>5 Nights</span>
//                     <span>7 Nights</span>
//                   </div>
//                 </div>

//                 {/* Guest Slider */}
//                 <div className="space-y-4">
//                   <div className="flex justify-between items-center">
//                     <label className="text-xs uppercase tracking-wider text-brand-400 font-semibold">3. Number of Guests</label>
//                     <span className="text-sm font-semibold text-emerald-400 bg-brand-900/60 px-3 py-1 rounded-full border border-brand-800">{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
//                   </div>
//                   <input
//                     type="range"
//                     min="1"
//                     max="6"
//                     value={guests}
//                     onChange={(e) => setGuests(Number(e.target.value))}
//                     className="w-full h-1.5 bg-brand-950 rounded-lg appearance-none cursor-pointer accent-brand-500"
//                   />
//                   <div className="flex justify-between text-[10px] text-brand-400 font-semibold px-1">
//                     <span>1 Guest</span>
//                     <span>2 Guests</span>
//                     <span>4 Guests</span>
//                     <span>6 Guests Max</span>
//                   </div>
//                 </div>

//               </div>

//               {/* Step 3: Add-on Checkboxes */}
//               <div className="space-y-4">
//                 <label className="text-xs uppercase tracking-wider text-brand-400 font-semibold block">4. Bespoke Additions</label>
//                 <div className="grid sm:grid-cols-3 gap-4">

//                   {/* Helicopter transfer */}
//                   <button
//                     onClick={() => toggleAddon('helicopter')}
//                     className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all duration-300 ${addons.helicopter
//                       ? 'bg-brand-500/5 border-brand-500 text-white'
//                       : 'bg-brand-950/40 border-brand-850 hover:border-brand-800 text-brand-300'
//                       }`}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={addons.helicopter}
//                       onChange={() => { }} // Controlled by button click
//                       className="mt-1 accent-brand-500 h-4 w-4 rounded cursor-pointer"
//                     />
//                     <div className="space-y-0.5">
//                       <span className="text-xs font-semibold block text-white">Helicopter Transit</span>
//                       <span className="text-[10px] text-brand-400 block">$450 / guest</span>
//                     </div>
//                   </button>

//                   {/* Spa Treatment */}
//                   <button
//                     onClick={() => toggleAddon('massage')}
//                     className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all duration-300 ${addons.massage
//                       ? 'bg-brand-500/5 border-brand-500 text-white'
//                       : 'bg-brand-950/40 border-brand-850 hover:border-brand-800 text-brand-300'
//                       }`}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={addons.massage}
//                       onChange={() => { }}
//                       className="mt-1 accent-brand-500 h-4 w-4 rounded cursor-pointer"
//                     />
//                     <div className="space-y-0.5">
//                       <span className="text-xs font-semibold block text-white">Spa & Hot Massage</span>
//                       <span className="text-[10px] text-brand-400 block">$180 / guest</span>
//                     </div>
//                   </button>

//                   {/* Private Cellar */}
//                   <button
//                     onClick={() => toggleAddon('wine')}
//                     className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all duration-300 ${addons.wine
//                       ? 'bg-brand-500/5 border-brand-500 text-white'
//                       : 'bg-brand-950/40 border-brand-850 hover:border-brand-800 text-brand-300'
//                       }`}
//                   >
//                     <input
//                       type="checkbox"
//                       checked={addons.wine}
//                       onChange={() => { }}
//                       className="mt-1 accent-brand-500 h-4 w-4 rounded cursor-pointer"
//                     />
//                     <div className="space-y-0.5">
//                       <span className="text-xs font-semibold block text-white">Sommelier Wine Pack</span>
//                       <span className="text-[10px] text-brand-400 block">$95 / night</span>
//                     </div>
//                   </button>

//                 </div>
//               </div>

//             </div>

//             {/* Receipt Summary Card (Col-span 5) */}
//             <div className="lg:col-span-5 bg-brand-900/60 border border-brand-800 p-6 md:p-8 rounded-3xl shadow-xl flex flex-col justify-between gap-6 relative overflow-hidden">
//               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-2xl pointer-events-none"></div>

//               <div className="space-y-6">
//                 <div className="flex justify-between items-center pb-4 border-b border-brand-800/80">
//                   <div>
//                     <span className="text-[10px] uppercase tracking-widest text-brand-400 block font-semibold">JOURNEY SUMMARY</span>
//                     <h3 className="font-serif text-xl font-bold text-white">Three Capes Odyssey</h3>
//                   </div>
//                   <Sparkles className="h-5 w-5 text-emerald-400" />
//                 </div>

//                 {/* Detail Breakdown */}
//                 <div className="space-y-3.5 text-sm text-brand-200">
//                   <div className="flex justify-between">
//                     <span className="font-light">Package level:</span>
//                     <span className="font-semibold text-white">{selectedPkg.name}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="font-light">Base stay details:</span>
//                     <span className="font-semibold text-white">{guests} guests × {nights} nights</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="font-light">Base package pricing:</span>
//                     <span className="font-semibold text-white">${baseCost.toLocaleString()}</span>
//                   </div>

//                   {/* Addon details conditionally shown */}
//                   {Object.values(addons).some(Boolean) && (
//                     <div className="pt-3 border-t border-brand-900/60 space-y-2">
//                       <span className="text-[11px] uppercase tracking-wider text-brand-400 block font-semibold">Custom Upgrades</span>
//                       {addons.helicopter && (
//                         <div className="flex justify-between text-xs">
//                           <span className="font-light text-brand-300">Helicopter Transit (Return)</span>
//                           <span className="font-medium text-white">+${(450 * guests).toLocaleString()}</span>
//                         </div>
//                       )}
//                       {addons.massage && (
//                         <div className="flex justify-between text-xs">
//                           <span className="font-light text-brand-300">Eco-Spa Massage</span>
//                           <span className="font-medium text-white">+${(180 * guests).toLocaleString()}</span>
//                         </div>
//                       )}
//                       {addons.wine && (
//                         <div className="flex justify-between text-xs">
//                           <span className="font-light text-brand-300">Sommelier Selected Cellar</span>
//                           <span className="font-medium text-white">+${(95 * nights).toLocaleString()}</span>
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   {/* Inclusive values */}
//                   <div className="pt-4 border-t border-brand-900/60 space-y-2">
//                     <span className="text-[11px] uppercase tracking-wider text-brand-400 block font-semibold">Package Inclusions</span>
//                     <div className="grid grid-cols-2 gap-2 text-xs">
//                       {selectedPkg.features.map((feature, i) => (
//                         <div key={i} className="flex items-center gap-1.5">
//                           <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
//                           <span className="truncate text-brand-300 font-light">{feature}</span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Cost Summary & Final CTA */}
//               <div className="space-y-4 pt-6 border-t border-brand-850">
//                 <div className="flex justify-between items-baseline">
//                   <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">Total Estimate</span>
//                   <div className="text-right">
//                     <span className="text-3xl sm:text-4xl font-serif font-bold text-white">${totalCost.toLocaleString()}</span>
//                     <span className="text-[10px] text-brand-400 block uppercase font-medium tracking-wide">AUD • GST Inclusive</span>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => alert(`Thank you! A bespoke proposal for your ${nights}-night ${selectedPkg.name} stay has been initialized.`)}
//                   className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 to-emerald-400 hover:from-brand-400 hover:to-emerald-300 text-brand-950 font-bold tracking-wider uppercase text-xs shadow-lg hover:shadow-brand-500/20 transition-all duration-300 transform hover:-translate-y-0.5"
//                 >
//                   Request Detailed Proposal
//                 </button>

//                 <div className="flex items-center justify-center gap-2 text-[10px] text-brand-400 uppercase font-semibold tracking-wider">
//                   <ShieldCheck className="h-4 w-4 text-emerald-400" />
//                   <span>Free booking modifications up to 14 days prior</span>
//                 </div>
//               </div>

//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Sustainable Values / Icons Banner */}
//       <section id="features" className="py-24 bg-brand-950 border-t border-brand-900/50">
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="grid md:grid-cols-3 gap-8">

//             <div className="bg-brand-900/20 border border-brand-850/60 p-8 rounded-2xl space-y-4 hover:border-brand-800 transition-all duration-300">
//               <div className="h-12 w-12 rounded-xl bg-brand-900 border border-brand-800/80 flex items-center justify-center">
//                 <Award className="h-6 w-6 text-brand-400" />
//               </div>
//               <h4 className="font-serif text-xl font-bold text-white">Award-Winning Lodging</h4>
//               <p className="text-brand-300 font-light text-sm leading-relaxed">
//                 Experience award-winning architecture custom built to withstand wild southern conditions while minimizing footprint.
//               </p>
//             </div>

//             <div className="bg-brand-900/20 border border-brand-850/60 p-8 rounded-2xl space-y-4 hover:border-brand-800 transition-all duration-300">
//               <div className="h-12 w-12 rounded-xl bg-brand-900 border border-brand-800/80 flex items-center justify-center">
//                 <Coffee className="h-6 w-6 text-brand-400" />
//               </div>
//               <h4 className="font-serif text-xl font-bold text-white">Locally Sourced Gourmet</h4>
//               <p className="text-brand-300 font-light text-sm leading-relaxed">
//                 Enjoy 3-course dinners curated nightly by expert local chefs, featuring fresh Tasmania seafood and regional wines.
//               </p>
//             </div>

//             <div className="bg-brand-900/20 border border-brand-850/60 p-8 rounded-2xl space-y-4 hover:border-brand-800 transition-all duration-300">
//               <div className="h-12 w-12 rounded-xl bg-brand-900 border border-brand-800/80 flex items-center justify-center">
//                 <Sparkles className="h-6 w-6 text-brand-400" />
//               </div>
//               <h4 className="font-serif text-xl font-bold text-white">Off-Grid Sustainability</h4>
//               <p className="text-brand-300 font-light text-sm leading-relaxed">
//                 All lodges utilize advanced rainwater filtration, composting systems, and solar arrays for a 100% sustainable adventure.
//               </p>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Review Section */}
//       <section className="py-24 bg-brand-900/20 border-t border-brand-900/50">
//         <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
//           <div className="flex justify-center gap-1">
//             {[...Array(5)].map((_, i) => (
//               <Star key={i} className="h-5 w-5 text-brand-400 fill-brand-400" />
//             ))}
//           </div>
//           <blockquote className="font-serif text-2xl md:text-3xl text-white italic leading-relaxed font-semibold">
//             "The Three Capes Experience is a masterclass in luxurious off-grid living. Ascending the giant organ pipe columns of Cape Pillar under early morning fog was a spiritual moment I will never forget."
//           </blockquote>
//           <div className="space-y-1">
//             <span className="font-semibold text-white block">Evelyn Sterling</span>
//             <span className="text-xs uppercase tracking-widest text-brand-400">Luxury Travel Editor • London</span>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="mt-auto bg-brand-950 border-t border-brand-900/80 py-12 px-6">
//         <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
//           <div className="text-center md:text-left">
//             <span className="font-serif text-lg font-bold text-white tracking-wide">THREE CAPES</span>
//             <p className="text-xs text-brand-400 mt-1 font-light">© 2026 Three Capes Lodge. All rights reserved. Registered Tasmanian Eco-Operator.</p>
//           </div>

//           <div className="flex gap-6 text-sm text-brand-300 font-medium">
//             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
//             <a href="#" className="hover:text-white transition-colors">Park Guidelines</a>
//             <a href="#" className="hover:text-white transition-colors">Contact</a>
//           </div>
//         </div>
//       </footer>
