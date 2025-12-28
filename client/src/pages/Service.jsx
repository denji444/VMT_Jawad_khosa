import React from 'react';
import { Plane, Briefcase, Gem, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Service = () => {
    const services = [
        {
            icon: <Briefcase className="w-12 h-12 text-white" />,
            title: "Corporate",
            description: "Executive travel solutions for business professionals who demand punctuality and discretion.",
            price: "From $150/hr"
        },
        {
            icon: <Plane className="w-12 h-12 text-white" />,
            title: "Airport Transfer",
            description: "Seamless airport transfers with flight tracking and meet-and-greet service.",
            price: "From $100/trip"
        },
        {
            icon: <Gem className="w-12 h-12 text-white" />,
            title: "Wedding",
            description: "Make your special day unforgettable with our fleet of pristine luxury vehicles.",
            price: "Custom Packages"
        }
    ];

    return (
        <div className="min-h-screen bg-white text-black font-sans overflow-x-hidden selection:bg-red-600 selection:text-white pt-24">
            {/* Hero Section */}
            <section className="relative py-20 px-4 overflow-hidden bg-black text-white">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-red-600 skew-x-[-20deg] translate-x-1/3 opacity-20"></div>

                <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-block px-4 py-2 bg-red-600 text-white font-bold uppercase tracking-widest text-xs mb-4">
                            Premium Services
                        </div>
                        <h1 className="text-6xl sm:text-8xl font-black uppercase leading-[0.9] italic">
                            Beyond <br />
                            <span className="text-red-600">Driving</span>
                        </h1>
                        <p className="text-xl font-medium text-gray-400 max-w-md border-l-4 border-red-600 pl-6 py-2">
                            Experience a level of service that anticipates your needs before you even ask.
                        </p>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1000"
                            alt="Chauffeur Service"
                            className="w-full h-auto drop-shadow-2xl transform hover:scale-105 transition-transform duration-500 border-4 border-white grayscale hover:grayscale-0"
                        />
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-16">
                        <h2 className="text-5xl sm:text-7xl font-black uppercase italic">
                            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Expertise</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="group cursor-pointer">
                                <div className="relative overflow-hidden bg-black p-8 aspect-[4/5] mb-6 border-b-8 border-red-600 hover:bg-red-600 transition-colors duration-500 flex flex-col justify-between">
                                    <div className="bg-white/10 p-4 w-fit rounded-full mb-6 group-hover:bg-black/20 transition-colors">
                                        {service.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-3xl font-black uppercase italic text-white mb-4">{service.title}</h3>
                                        <p className="text-gray-400 font-medium mb-6 group-hover:text-white/90">{service.description}</p>
                                        <p className="text-white font-bold text-xl">{service.price}</p>
                                    </div>
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowRight className="text-white w-8 h-8 -rotate-45" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-gray-100 -skew-y-3 relative z-20">
                <div className="skew-y-3 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-black uppercase italic text-center mb-16">How It Works</h2>
                    <div className="grid md:grid-cols-3 gap-12 relative">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-300 -z-10 -translate-y-1/2"></div>

                        {[
                            { step: "01", title: "Book", desc: "Choose your vehicle and service via our app or website." },
                            { step: "02", title: "Confirm", desc: "Receive instant confirmation and chauffeur details." },
                            { step: "03", title: "Enjoy", desc: "Sit back and relax while we handle the rest." }
                        ].map((item, index) => (
                            <div key={index} className="bg-white p-8 border-4 border-black text-center relative">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-600 text-white font-black text-xl w-12 h-12 flex items-center justify-center rounded-full border-4 border-white">
                                    {item.step}
                                </div>
                                <h3 className="text-2xl font-black uppercase italic mt-4 mb-2">{item.title}</h3>
                                <p className="text-gray-500 font-medium">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 bg-black text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl sm:text-7xl font-black uppercase italic mb-8">
                        Ready To <span className="text-red-600">Upgrade?</span>
                    </h2>
                    <p className="text-xl text-gray-400 mb-12">
                        Book your premium service today and experience the difference.
                    </p>
                    <Link to="/register" className="inline-block px-12 py-6 bg-red-600 text-white font-black uppercase tracking-widest hover:bg-white hover:text-black transition-colors skew-x-[-10deg]">
                        <span className="block skew-x-[10deg]">Book Now</span>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Service;
