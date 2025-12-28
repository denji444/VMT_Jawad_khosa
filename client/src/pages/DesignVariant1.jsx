import React, { useState } from 'react';
import { ArrowRight, Star, MapPin, Shield, Clock, Phone, Menu, X } from 'lucide-react';

const DesignVariant1 = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-black selection:text-white">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-bold">U</div>
                            <span className="text-xl font-bold tracking-tight">Unique</span>
                        </div>

                        <div className="hidden md:flex items-center gap-8">
                            <a href="#" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">About Us</a>
                            <a href="#" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Cars</a>
                            <a href="#" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Features</a>
                            <a href="#" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Help</a>
                        </div>

                        <div className="hidden md:flex items-center gap-4">
                            <button className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-all transform hover:scale-105">
                                Book Now
                            </button>
                        </div>

                        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <h1 className="text-5xl sm:text-7xl font-bold leading-[1.1] tracking-tight">
                            Premium <br />
                            Car Rental <br />
                            in New York
                        </h1>
                        <p className="text-lg text-gray-600 max-w-md leading-relaxed">
                            Don't deny yourself the pleasure of driving the best premium cars from around the world here and now.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all flex items-center gap-2 group">
                                Rent a Car
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="px-8 py-4 bg-gray-100 text-black rounded-full font-medium hover:bg-gray-200 transition-all">
                                View Fleet
                            </button>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-gray-100 rounded-[3rem] -z-10 rotate-3"></div>
                        <img
                            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000"
                            alt="Premium Sports Car"
                            className="w-full h-auto rounded-3xl shadow-2xl transform hover:-translate-y-2 transition-transform duration-500"
                        />

                        {/* Floating Card */}
                        <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden sm:block">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Pick-up Location</p>
                                    <p className="font-bold">JFK Airport, NY</p>
                                </div>
                            </div>
                            <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full w-2/3 bg-black rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brands Section */}
            <section className="py-12 border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['BMW', 'Mercedes', 'Audi', 'Porsche', 'Tesla', 'Lexus'].map((brand) => (
                            <span key={brand} className="text-xl font-bold hover:text-black cursor-pointer transition-colors">{brand}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Website Showcase */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative order-2 lg:order-1">
                            <div className="absolute inset-0 bg-black/5 rounded-full blur-3xl transform scale-75"></div>
                            <img
                                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
                                alt="Website Interface"
                                className="relative mx-auto w-64 rounded-[3rem] shadow-2xl border-8 border-white"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=800"
                                alt="Website Interface 2"
                                className="absolute top-12 right-12 lg:right-32 w-56 rounded-[2.5rem] shadow-xl border-8 border-white hidden sm:block"
                            />
                        </div>
                        <div className="order-1 lg:order-2 space-y-6">
                            <span className="text-sm font-bold tracking-wider text-gray-500 uppercase">Convenient Interaction</span>
                            <h2 className="text-4xl md:text-5xl font-bold">Modern Website</h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                We developed a simple and functional website. It is built in such a way as to simplify the problem of car selection and rental process. View the location, statement, and other information about each of the vehicles in one click.
                            </p>
                            <button className="px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all inline-flex items-center gap-2">
                                Book Now
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Fleet Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-sm font-bold tracking-wider text-gray-500 uppercase">Only the best cars</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">Our Vehicle Fleet</h2>
                        <p className="text-gray-600">
                            We provide our customers with the most incredible driving emotions. That's why we have only world-class cars in our fleet.
                        </p>
                    </div>

                    <div className="flex justify-center gap-4 mb-12 flex-wrap">
                        {['All', 'Sports', 'Hypercars', 'SUV', 'Electric', 'Limousine'].map((cat, i) => (
                            <button
                                key={cat}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${i === 0 ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="group cursor-pointer">
                                <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[4/3] mb-4">
                                    <img
                                        src={`https://images.unsplash.com/photo-${item === 1 ? '1603584173870-7f23fdae1b7a' : item === 2 ? '1503376763036-066120622c74' : '1555215690-8d45c1b67e38'}?auto=format&fit=crop&q=80&w=800`}
                                        alt="Car"
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold">
                                        $1,200/day
                                    </div>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div>
                                        <h3 className="text-xl font-bold">Porsche 911 GT3</h3>
                                        <p className="text-gray-500 text-sm">Sports Car • 2 Passengers</p>
                                    </div>
                                    <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                                        <ArrowRight size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <button className="inline-flex items-center gap-2 text-sm font-bold border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-all">
                            Show All Models <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-16">
                        <span className="text-sm font-bold tracking-wider text-gray-500 uppercase">Why choose us</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-2">Key Features</h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Star, title: "Premium Package", desc: "All models have a premium package" },
                            { icon: Phone, title: "24/7 Support", desc: "Technical support at any time" },
                            { icon: Clock, title: "Fast Delivery", desc: "Car delivery within an hour" },
                            { icon: Shield, title: "Confidentiality", desc: "Absolute confidentiality guaranteed" }
                        ].map((feature, i) => (
                            <div key={i} className="p-8 rounded-3xl border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 group">
                                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors">
                                    <feature.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="bg-black rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full opacity-20">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/20 rounded-full"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/10 rounded-full"></div>
                    </div>

                    <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                        <h2 className="text-4xl md:text-5xl font-bold text-white">Drive with Unique Today</h2>
                        <p className="text-gray-400 text-lg">
                            Get the website to explore the world of premium cars - that's exciting!
                        </p>
                        <button className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-all inline-flex items-center gap-2">
                            Book Now
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-gray-100 mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8 mb-12">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white font-bold">U</div>
                                <span className="text-xl font-bold">Unique</span>
                            </div>
                            <div className="flex gap-4 text-sm font-medium text-gray-500">
                                <a href="#" className="hover:text-black">Terms</a>
                                <a href="#" className="hover:text-black">Privacy</a>
                                <a href="#" className="hover:text-black">Cookies</a>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-gray-500">
                                <li><a href="#" className="hover:text-black">About Us</a></li>
                                <li><a href="#" className="hover:text-black">Careers</a></li>
                                <li><a href="#" className="hover:text-black">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Subscribe</h4>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="bg-gray-100 px-4 py-2 rounded-full text-sm outline-none focus:ring-2 focus:ring-black/5 w-full"
                                />
                                <button className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center shrink-0 hover:bg-gray-800">
                                    <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="text-center text-xs text-gray-400">
                        © 2024 Unique Car Rental. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default DesignVariant1;
