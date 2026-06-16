import { useState, useEffect } from 'react';
import { Compass, Menu, X, Mountain, ChevronDown, Mail, Phone } from 'lucide-react';

// Centralized navigation data
const navLinks = [
    { title: 'Home', href: '#' },
    {
        title: 'Our Cottages',
        href: '#',
        dropdown: [
            { title: 'Blue Rose', href: '#' },
            { title: "Eden's Garden", href: '#' }
        ]
    },
    { title: 'Attractions', href: '#' },
    { title: 'Booking & Rates', href: '#' }
];

function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isMobileMenuOpen]);

    return (
        <>
            <header className="sticky top-0 z-50 backdrop-blur-md bg-brand-950/70 border-b border-brand-900/80 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                    {/* Brand Logo */}
                    <div className="flex items-center gap-3 relative z-50">
                        <div className="bg-gradient-to-tr from-[#402101] to-accent-300 p-2.5 rounded-xl shadow-lg shadow-accent-500/10">
                            <Mountain className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-black block">THREE CAPES</span>
                            <span className="text-[10px] tracking-[0.25em] text-accent-400 uppercase block -mt-1 ">OceanFront Vacation Rentals</span>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8 text-sm md:text-[16px] font-medium text-accent-400">
                        {navLinks.map((link) => (
                            <div key={link.title} className="relative group">
                                <a
                                    href={link.href}
                                    className="flex items-center gap-1 hover:text-accent-300 transition-colors duration-200 py-2"
                                >
                                    {link.title}
                                    {link.dropdown && <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />}
                                </a>

                                {/* Desktop Dropdown */}
                                {link.dropdown && (
                                    <div className="absolute top-full left-0 mt-1 w-48 bg-brand-900 border border-brand-800 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 overflow-hidden">
                                        {link.dropdown.map((sublink) => (
                                            <a
                                                key={sublink.title}
                                                href={sublink.href}
                                                className="block px-4 py-3 text-sm md:text-[16px] hover:bg-brand-800 hover:text-accent-400 transition-colors"
                                            >
                                                {sublink.title}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Desktop Utility & Mobile Toggle */}
                    <div className="flex items-center gap-6 relative z-50">
                        {/* Contact Icons */}
                        <div className="hidden md:flex items-center gap-4 text-accent-400">
                            <a href="mailto:doug.coates@threecapes.com" className="hover:text-accent-300 transition-colors" aria-label="Email Us">
                                <Mail className="h-5 w-5" />
                            </a>
                            <a href="tel:(800) 948-9028" className="hover:text-accent-300 transition-colors" aria-label="Call Us">
                                <Phone className="h-5 w-5" />
                            </a>
                        </div>

                        <a
                            href="#booking"
                            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#402101] hover:bg-accent-800 text-white transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/20"
                        >
                            Book Escape
                        </a>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-brand-200 hover:text-white transition-colors"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </header>

            {/* --- Mobile Menu Drawer Section (Top-Down Layout with Second Navbar Fonts) --- */}
            <div
                className={`md:hidden fixed top-20 left-0 w-full bg-brand-950 transition-all duration-300 ease-in-out z-40 overflow-hidden flex flex-col ${
                    // Height calculation subtracts the 5rem (h-20) header
                    isMobileMenuOpen ? 'h-[calc(90vh-5rem)] opacity-100' : 'h-0 opacity-0 pointer-events-none'
                    }`}
            >
                {/* Links list area */}
                <div className="flex flex-col flex-grow px-6 pt-4 overflow-y-auto">
                    {navLinks.map((link, idx) => (
                        <div key={idx} className="flex flex-col border-b border-brand-800/50">
                            <div className="flex items-center justify-between">
                                <a
                                    href={link.href}
                                    onClick={() => !link.dropdown && setIsMobileMenuOpen(false)}
                                    // Exact font and text classes from your second navbar
                                    className="text-xl font-serif text-black hover:text-brand-400 transition-colors block py-5 flex-1"
                                >
                                    {link.title}
                                </a>
                                {link.dropdown && (
                                    <button
                                        onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                                        className="p-4 text-brand-200 hover:text-white transition-colors -mr-4"
                                    >
                                        <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${mobileDropdownOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                )}
                            </div>

                            {/* Mobile Dropdown Options */}
                            {link.dropdown && (
                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${mobileDropdownOpen ? 'max-h-40 opacity-100 pb-4' : 'max-h-0 opacity-0'
                                        }`}
                                >
                                    <div className="pl-4 flex flex-col gap-4 border-l-2 border-brand-800/50 ml-2">
                                        {link.dropdown.map((sublink) => (
                                            <a
                                                key={sublink.title}
                                                href={sublink.href}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                // Exact font and text classes from your second navbar
                                                className="text-black hover:text-brand-400 text-lg block"
                                            >
                                                {sublink.title}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Drawer Contact Utilities */}
                    <div className="flex items-center justify-center gap-8 py-10 mt-auto">
                        <a href="mailto:doug.coates@threecapes.com" className="flex flex-col items-center gap-2 text-brand-200 hover:text-accent-400 transition-colors">
                            <div className="bg-accent-950/40 p-3 rounded-full text-accent-400">
                                <Mail className="h-5 w-5" />
                            </div>
                            <span className="text-xs">Email</span>
                        </a>
                        <a href="tel:+18009489028" className="flex flex-col items-center gap-2 text-brand-200 hover:text-accent-400 transition-colors">
                            <div className="bg-accent-950/40 p-3 rounded-full text-accent-400">
                                <Phone className="h-5 w-5" />
                            </div>
                            <span className="text-xs">Call</span>
                        </a>
                    </div>
                </div>

                {/* Full Width Book Now Button perfectly anchored at the bottom */}
                <div className="w-full bg-[#402101]">
                    <a
                        href="#booking"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex justify-center w-full py-5 text-white font-bold text-sm tracking-wider uppercase hover:bg-accent-800 transition-colors"
                    >
                        Book Escape
                    </a>
                </div>
            </div>
        </>
    );
}

export default Navbar;