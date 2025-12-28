import React, { useState } from 'react';
import { ArrowRight, Zap, Trophy, Timer, Shield, Menu, X, Play } from 'lucide-react';

const DesignVariant3 = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden selection:bg-red-600 selection:text-white">
            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm border-b-4 border-red-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-24">
                        <div className="flex items-center gap-2">
                            <span className="text-3xl font-black italic tracking-tighter uppercase">Unique<span className="text-red-600">.</span></span>
                        </div>

                        <div className="hidden md:flex items-center gap-12">
                            <a href="#" className="text-lg font-bold uppercase tracking-wider hover:text-red-600 transition-colors">Cars</a>
                            <a href="#" className="text-lg font-bold uppercase tracking-wider hover:text-red-600 transition-colors">About</a>
                            <a href="#" className="text-lg font-bold uppercase tracking-wider hover:text-red-600 transition-colors">Service</a>
                        </div>

                        <div className="hidden md:flex items-center gap-4">
                            <button className="px-8 py-3 bg-black text-white text-sm font-black uppercase tracking-widest hover:bg-red-600 transition-colors skew-x-[-10deg]">
                                <span className="block skew-x-[10deg]">Book Now</span>
                            </button>
                        </div>

                        <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-40 pb-32 px-4 overflow-hidden bg-gray-100">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-red-600 skew-x-[-20deg] translate-x-1/3"></div>

                <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-block px-4 py-2 bg-black text-white font-bold uppercase tracking-widest text-xs mb-4">
                            Premium Car Rental
                        </div>
                        <h1 className="text-6xl sm:text-8xl font-black uppercase leading-[0.9] italic">
                            Drive <br />
                            The <br />
                            <span className="text-white text-stroke-black">Legend</span>
                        </h1>
                        <p className="text-xl font-medium text-gray-800 max-w-md border-l-4 border-black pl-6 py-2">
                            Don't just drive. Experience the thrill of the world's most powerful machines.
                        </p>
                        <div className="flex flex-wrap gap-6 pt-4">
                            <button className="px-10 py-5 bg-red-600 text-white font-black uppercase tracking-widest hover:bg-black transition-colors shadow-lg shadow-red-600/30">
                                Choose Car
                            </button>
                            <button className="px-10 py-5 bg-white border-2 border-black text-black font-black uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                                View Video
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1000"
                            alt="Sports Car"
                            className="w-full h-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute -bottom-10 -left-10 bg-black text-white p-8 skew-x-[-10deg] shadow-2xl hidden sm:block">
                            <div className="skew-x-[10deg]">
                                <p className="text-red-600 font-black uppercase text-sm mb-1">Daily Rate</p>
                                <p className="text-4xl font-black">$1,200</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-black text-white py-20 -skew-y-3 relative z-20 mt-[-50px]">
                <div className="skew-y-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        {[
                            { label: "Top Speed", value: "350", unit: "km/h" },
                            { label: "0-100 km/h", value: "2.8", unit: "sec" },
                            { label: "Engine", value: "V12", unit: "Turbo" },
                            { label: "Power", value: "780", unit: "HP" }
                        ].map((stat, i) => (
                            <div key={i} className="space-y-2">
                                <p className="text-5xl font-black text-red-600">{stat.value}</p>
                                <p className="text-sm font-bold uppercase tracking-widest text-gray-400">{stat.label} <span className="text-white">{stat.unit}</span></p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Fleet Grid */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-16">
                        <h2 className="text-5xl sm:text-7xl font-black uppercase italic">
                            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Fleet</span>
                        </h2>
                        <div className="hidden md:flex gap-4">
                            <button className="w-12 h-12 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                                <ArrowRight className="rotate-180" />
                            </button>
                            <button className="w-12 h-12 bg-black text-white flex items-center justify-center hover:bg-red-600 border-2 border-black hover:border-red-600 transition-colors">
                                <ArrowRight />
                            </button>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "Ferrari F8", img: "1592750475338-9e906c657640" },
                            { name: "McLaren 720S", img: "1621135802920-133df287f89c" },
                            { name: "Porsche GT3 RS", img: "1503376763036-066120622c74" }
                        ].map((car, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="relative overflow-hidden bg-gray-100 aspect-[4/3] mb-6 border-b-4 border-transparent group-hover:border-red-600 transition-all">
                                    <img
                                        src={`https://images.unsplash.com/photo-${car.img}?auto=format&fit=crop&q=80&w=800`}
                                        alt={car.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute top-0 right-0 bg-red-600 text-white px-4 py-2 font-black uppercase text-sm transform translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                                        Book Now
                                    </div>
                                </div>
                                <h3 className="text-2xl font-black uppercase italic mb-1">{car.name}</h3>
                                <p className="text-gray-500 font-medium">Starting at $900/day</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Website Section */}
            <section className="py-20 bg-gray-900 text-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1 relative">
                            <div className="absolute inset-0 bg-red-600 blur-[100px] opacity-20"></div>
                            <img
                                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800"
                                alt="Website"
                                className="relative mx-auto w-72 rotate-[-10deg] drop-shadow-2xl border-4 border-gray-800 rounded-[3rem]"
                            />
                        </div>
                        <div className="order-1 lg:order-2 space-y-8">
                            <h2 className="text-5xl sm:text-7xl font-black uppercase italic leading-none">
                                Control <br />
                                <span className="text-red-600">Power</span>
                            </h2>
                            <p className="text-xl text-gray-400 max-w-md">
                                Use the website. Choose your beast. Conquer the road. It's that simple.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors flex items-center justify-center gap-3">
                                    <Zap size={20} /> Book Now
                                </button>
                                <button className="px-8 py-4 border-2 border-white text-white font-black uppercase tracking-widest hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-3">
                                    <Play size={20} /> Google Play
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-white pt-24 pb-12 border-t-8 border-red-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
                        <div>
                            <span className="text-4xl font-black italic tracking-tighter uppercase">Unique<span className="text-red-600">.</span></span>
                            <p className="mt-4 text-gray-500 max-w-xs">
                                Premium car rental service for those who demand excellence.
                            </p>
                        </div>
                        <div className="flex gap-8">
                            {['Instagram', 'Twitter', 'Facebook', 'YouTube'].map((social) => (
                                <a key={social} href="#" className="text-gray-500 hover:text-red-600 font-bold uppercase tracking-wider transition-colors">
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-800 pt-12">
                        {[
                            { title: "Company", links: ["About", "Careers", "Press", "Blog"] },
                            { title: "Support", links: ["Help Center", "Terms", "Privacy", "Contact"] },
                            { title: "Fleet", links: ["Sports", "Luxury", "SUV", "Electric"] },
                            { title: "Locations", links: ["New York", "Los Angeles", "Miami", "Las Vegas"] }
                        ].map((col, i) => (
                            <div key={i}>
                                <h4 className="font-bold uppercase tracking-widest mb-6 text-red-600">{col.title}</h4>
                                <ul className="space-y-3">
                                    {col.links.map((link) => (
                                        <li key={link}>
                                            <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">{link}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default DesignVariant3;
