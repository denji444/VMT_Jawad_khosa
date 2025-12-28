import React from 'react';
import { Shield, Users, Trophy, Target } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden selection:bg-red-600 selection:text-white pt-24">
            {/* Hero Section */}
            <section className="relative py-20 px-4 overflow-hidden bg-gray-100">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-red-600 skew-x-[-20deg] translate-x-1/3"></div>

                <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-block px-4 py-2 bg-black text-white font-bold uppercase tracking-widest text-xs mb-4">
                            Our Story
                        </div>
                        <h1 className="text-6xl sm:text-8xl font-black uppercase leading-[0.9] italic">
                            Driven <br />
                            By <br />
                            <span className="text-white text-stroke-black">Passion</span>
                        </h1>
                        <p className="text-xl font-medium text-gray-800 max-w-md border-l-4 border-black pl-6 py-2">
                            We don't just rent cars. We provide access to the world's most exclusive automotive experiences.
                        </p>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1562141961-b5d1855d7f30?auto=format&fit=crop&q=80&w=1000"
                            alt="Luxury Car Interior"
                            className="w-full h-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500 border-4 border-black"
                        />
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 bg-black text-white -skew-y-3 relative z-20 mt-[-50px]">
                <div className="skew-y-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="space-y-4">
                            <Target className="w-12 h-12 text-red-600" />
                            <h3 className="text-2xl font-black uppercase italic">Our Mission</h3>
                            <p className="text-gray-400 font-medium">
                                To redefine luxury mobility by offering an unparalleled fleet of premium vehicles combined with white-glove service that exceeds expectations.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <Shield className="w-12 h-12 text-red-600" />
                            <h3 className="text-2xl font-black uppercase italic">Quality First</h3>
                            <p className="text-gray-400 font-medium">
                                Every vehicle in our fleet is meticulously maintained and inspected to ensure peak performance and absolute safety for our clients.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <Users className="w-12 h-12 text-red-600" />
                            <h3 className="text-2xl font-black uppercase italic">Client Focus</h3>
                            <p className="text-gray-400 font-medium">
                                We believe in building lasting relationships. Our dedicated concierge team is available 24/7 to ensure your journey is flawless.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        <div className="space-y-2">
                            <p className="text-6xl font-black text-red-600 italic">10+</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-black">Years Experience</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-6xl font-black text-red-600 italic">500+</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-black">Luxury Cars</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-6xl font-black text-red-600 italic">50k+</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-black">Happy Clients</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-6xl font-black text-red-600 italic">24/7</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-black">Support</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team/Values Section */}
            <section className="py-20 bg-gray-900 text-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-5xl sm:text-7xl font-black uppercase italic leading-none">
                                Join The <br />
                                <span className="text-red-600">Elite</span>
                            </h2>
                            <p className="text-xl text-gray-400 max-w-md">
                                Experience the difference of driving with Unique. Where every journey becomes a statement.
                            </p>
                            <button className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors skew-x-[-10deg]">
                                <span className="block skew-x-[10deg]">View Fleet</span>
                            </button>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-red-600 blur-[100px] opacity-20"></div>
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                                alt="CEO"
                                className="relative mx-auto w-full max-w-md grayscale hover:grayscale-0 transition-all duration-500 border-4 border-gray-800"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
