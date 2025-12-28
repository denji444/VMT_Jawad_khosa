import React, { useState } from 'react';
import { ArrowRight, Star, MapPin, Shield, Clock, Phone, Menu, X, ChevronRight } from 'lucide-react';

const DesignVariant2 = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-amber-500 selection:text-black">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center text-black font-bold shadow-lg shadow-amber-500/20">U</div>
                            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Unique</span>
                        </div>

                        <div className="hidden md:flex items-center gap-8">
                            <a href="#" className="text-sm font-medium text-gray-400 hover:text-amber-400 transition-colors">About Us</a>
                            <a href="#" className="text-sm font-medium text-gray-400 hover:text-amber-400 transition-colors">Cars</a>
                            <a href="#" className="text-sm font-medium text-gray-400 hover:text-amber-400 transition-colors">Services</a>
                            <a href="#" className="text-sm font-medium text-gray-400 hover:text-amber-400 transition-colors">Contact</a>
                        </div>

                        <div className="hidden md:flex items-center gap-4">
                            <button className="px-6 py-2.5 bg-white/10 border border-white/10 text-white text-sm font-medium rounded-lg hover:bg-white/20 transition-all backdrop-blur-sm">
                                Sign In
                            </button>
                            <button className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-amber-600 text-black text-sm font-bold rounded-lg hover:shadow-lg hover:shadow-amber-500/20 transition-all transform hover:scale-105">
                                Book Now
                            </button>
                        </div>

                        <button className="md:hidden p-2 text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none"></div>
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/20 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-amber-400 uppercase tracking-wider">
                            <Star size={12} className="fill-amber-400" /> Premium Fleet
                        </div>
                        <h1 className="text-5xl sm:text-7xl font-bold leading-[1.1] tracking-tight">
                            Experience the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">Extraordinary</span>
                        </h1>
                        <p className="text-lg text-gray-400 max-w-md leading-relaxed border-l-2 border-amber-500/50 pl-6">
                            Elevate your journey with our exclusive collection of luxury vehicles. Unmatched performance meets sophisticated design.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <button className="px-8 py-4 bg-white text-black rounded-lg font-bold hover:bg-gray-200 transition-all flex items-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                                Explore Fleet
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-lg font-medium hover:bg-white/10 transition-all backdrop-blur-sm">
                                How it Works
                            </button>
                        </div>

                        <div className="flex items-center gap-8 pt-8">
                            <div>
                                <p className="text-3xl font-bold text-white">50+</p>
                                <p className="text-sm text-gray-500 uppercase tracking-wider">Premium Cars</p>
                            </div>
                            <div className="w-px h-12 bg-white/10"></div>
                            <div>
                                <p className="text-3xl font-bold text-white">24/7</p>
                                <p className="text-sm text-gray-500 uppercase tracking-wider">Support</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-purple-500/20 rounded-full blur-[80px] -z-10"></div>
                        <img
                            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000"
                            alt="Luxury Car"
                            className="w-full h-auto rounded-2xl shadow-2xl border border-white/10"
                        />

                        {/* Glass Card */}
                        <div className="absolute -bottom-6 -right-6 bg-black/60 backdrop-blur-xl p-6 rounded-xl border border-white/10 shadow-2xl max-w-xs hidden sm:block">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-xs text-amber-400 font-bold uppercase tracking-wider mb-1">Featured</p>
                                    <p className="font-bold text-lg">Porsche 911 Turbo S</p>
                                </div>
                                <div className="bg-white/10 p-2 rounded-lg">
                                    <ArrowRight size={20} className="text-white" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <span>0-100 km/h in 2.7s</span>
                                <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                <span>640 HP</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brands Marquee */}
            <section className="py-10 border-y border-white/5 bg-white/[0.02]">
                <div className="max-w-7xl mx-auto px-4 overflow-hidden">
                    <div className="flex justify-between items-center opacity-40 grayscale">
                        {['BMW', 'Mercedes', 'Audi', 'Porsche', 'Tesla', 'Lexus'].map((brand) => (
                            <span key={brand} className="text-xl font-bold text-white hover:text-amber-400 hover:opacity-100 cursor-pointer transition-all duration-300">{brand}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Fleet Showcase */}
            <section className="py-24 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-4xl font-bold mb-2">Our <span className="text-amber-400">Collection</span></h2>
                            <p className="text-gray-400">Choose from our exclusive range of premium vehicles.</p>
                        </div>
                        <button className="hidden md:flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors">
                            View All Cars <ArrowRight size={16} />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: "Lamborghini Huracan", price: "$1,500", img: "1544614471-cb981fa0b63c" },
                            { name: "Mercedes AMG GT", price: "$900", img: "1618843479313-40f8afb4b4d8" },
                            { name: "Audi R8 V10", price: "$1,100", img: "1603584173870-7f23fdae1b7a" }
                        ].map((car, i) => (
                            <div key={i} className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1">
                                <div className="aspect-[16/10] overflow-hidden">
                                    <img
                                        src={`https://images.unsplash.com/photo-${car.img}?auto=format&fit=crop&q=80&w=800`}
                                        alt={car.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                                </div>
                                <div className="p-6 relative">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-white mb-1">{car.name}</h3>
                                            <p className="text-xs text-gray-400 uppercase tracking-wider">Sports Class</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-amber-400 font-bold text-lg">{car.price}</p>
                                            <p className="text-xs text-gray-500">/ day</p>
                                        </div>
                                    </div>
                                    <button className="w-full py-3 bg-white/10 hover:bg-amber-500 hover:text-black rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white/[0.02]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-4xl font-bold mb-6">Why Choose <span className="text-amber-400">Unique</span>?</h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                We understand that luxury is not just about the car, but the entire experience. From the moment you book until you return the keys, we ensure perfection.
                            </p>

                            <div className="space-y-6">
                                {[
                                    { title: "Premium Concierge", desc: "Personalized service for all your needs." },
                                    { title: "Doorstep Delivery", desc: "We bring the car to you, anywhere in the city." },
                                    { title: "Insurance Included", desc: "Full coverage for your peace of mind." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start">
                                        <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0 text-amber-400">
                                            <Star size={20} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                            <p className="text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-transparent rounded-3xl transform rotate-3"></div>
                            <img
                                src="https://images.unsplash.com/photo-1562141961-b5d1855d7f28?auto=format&fit=crop&q=80&w=800"
                                alt="Interior"
                                className="relative rounded-3xl shadow-2xl border border-white/10 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-4">
                <div className="max-w-5xl mx-auto bg-gradient-to-r from-amber-600 to-amber-800 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-[0_0_50px_rgba(245,158,11,0.3)]">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Drive?</h2>
                        <p className="text-amber-100 text-lg mb-8 max-w-2xl mx-auto">
                            Book on our website today and get 20% off your first premium rental. Experience the difference.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button className="px-8 py-4 bg-black text-white rounded-lg font-bold hover:bg-gray-900 transition-all flex items-center justify-center gap-2">
                                Book Now
                            </button>
                            <button className="px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-lg font-bold hover:bg-white/30 transition-all flex items-center justify-center gap-2">
                                Get it on Google Play
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 pt-16 pb-8 bg-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-black font-bold">U</div>
                                <span className="text-xl font-bold">Unique</span>
                            </div>
                            <p className="text-gray-500 mb-6 max-w-xs">
                                The world's leading premium car rental service. Luxury, performance, and style.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-6 text-white">Quick Links</h4>
                            <ul className="space-y-4 text-gray-500">
                                <li><a href="#" className="hover:text-amber-400 transition-colors">Fleet</a></li>
                                <li><a href="#" className="hover:text-amber-400 transition-colors">Services</a></li>
                                <li><a href="#" className="hover:text-amber-400 transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-amber-400 transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-6 text-white">Contact</h4>
                            <ul className="space-y-4 text-gray-500">
                                <li>+1 (555) 123-4567</li>
                                <li>info@unique.com</li>
                                <li>New York, NY 10001</li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-600 text-sm">© 2024 Unique Car Rental. All rights reserved.</p>
                        <div className="flex gap-6 text-gray-600">
                            <a href="#" className="hover:text-white transition-colors">Privacy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default DesignVariant2;
