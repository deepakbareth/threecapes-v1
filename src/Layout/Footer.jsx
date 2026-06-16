import { User, Mail, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-brand-500 border-t border-brand-900/50 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">

                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Column 1: Info Paragraph */}
                    <div className="lg:pr-4">
                        <p className="text-brand-100 text-sm leading-relaxed font-light">
                            Please feel free to contact us by email any time, or by phone 8am-8pm (pacific) with questions. For other times of day a text message to our local phone number is the best way to get a response. Our current contact information is located under the "Contacts" tab at the top of the page.
                        </p>
                    </div>

                    {/* Column 2: Contact Info */}
                    <div>
                        <h3 className="font-serif text-lg font-bold text-white tracking-widest uppercase mb-6">
                            Contact
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-sm text-brand-100">
                                <User className="w-5 h-5 text-[#402101]  shrink-0" />
                                <span>Three Capes Vacations</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-brand-100 hover:text-brand-400 transition-colors">
                                <Mail className="w-5 h-5 text-[#402101] shrink-0" />
                                <a href="mailto:doug.coates@threecapes.com">doug.coates@threecapes.com</a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-brand-100 hover:text-brand-400 transition-colors">
                                <Phone className="w-5 h-5 text-[#402101] shrink-0" />
                                df  <a href="tel:+15033201133">(503) 320-1133</a>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-brand-100 hover:text-brand-400 transition-colors">
                                <Phone className="w-5 h-5 text-[#402101] shrink-0" />
                                <a href="tel:+18009489028">(800) 948-9028</a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Useful Links */}
                    <div>
                        <h3 className="font-serif text-lg font-bold text-white tracking-widest uppercase mb-6">
                            Useful Links
                        </h3>
                        <ul className="space-y-3">
                            <li>
                                <a href="#home" className="text-sm text-brand-100 hover:text-brand-400 transition-colors">Home</a>
                            </li>
                            <li>
                                <a href="#accommodation" className="text-sm text-brand-100 hover:text-brand-400 transition-colors">Accommodation</a>
                            </li>
                            <li>
                                <a href="#gallery" className="text-sm text-brand-100 hover:text-brand-400 transition-colors">Gallery</a>
                            </li>
                            <li>
                                <a href="#booking" className="text-sm text-brand-100 hover:text-brand-400 transition-colors">Booking & Rates</a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Follow Us */}
                    <div>
                        <h3 className="font-serif text-lg font-bold text-white tracking-widest uppercase mb-6">
                            Follow Us
                        </h3>
                        <ul className="space-y-4">
                            <li>
                                <a href="#" className="flex items-center gap-3 text-sm text-brand-100 hover:text-brand-400 transition-colors">
                                    <svg className="w-5 h-5 text-[#402101]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                                    </svg>
                                    <span>Facebook</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-3 text-sm text-brand-100 hover:text-brand-400 transition-colors">
                                    <svg className="w-5 h-5 text-[#402101]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                    </svg>
                                    <span>Twitter</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-3 text-sm text-brand-100 hover:text-brand-400 transition-colors">
                                    <svg className="w-5 h-5 text-[#402101]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                    </svg>
                                    <span>Instagram</span>
                                </a>
                            </li>
                            <li>
                                <a href="#" className="flex items-center gap-3 text-sm text-brand-100 hover:text-brand-400 transition-colors">
                                    <svg className="w-5 h-5 text-[#402101]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.2-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.182 0 7.439 2.981 7.439 6.953 0 4.155-2.617 7.492-6.251 7.492-1.221 0-2.369-.635-2.763-1.385l-.753 2.874c-.272 1.041-1.01 2.342-1.503 3.136 1.144.333 2.346.516 3.585.516 6.62 0 11.986-5.368 11.986-11.987C24.004 5.367 18.637 0 12.017 0z" />
                                    </svg>
                                    <span>Pinterest</span>
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Copyright & Powered By Section */}
                <div className="pt-8 border-t border-brand-900/50 flex flex-col md:flex-row items-center justify-center gap-2 text-center">
                    <p className="text-xs text-brand-100 font-light tracking-wide">
                        Copyright &copy; Three Capes Vacations 2026. All Rights Reserved | Powered by
                    </p>

                </div>

            </div>
        </footer >
    );
}