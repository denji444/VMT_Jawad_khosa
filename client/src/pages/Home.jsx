import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowRight, Zap, Play } from 'lucide-react';

const Home = () => {
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const scrollToFleet = () => {
        const fleetSection = document.getElementById('fleet');
        if (fleetSection) {
            fleetSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            setLoading(true);
            const response = await api.get('/vehicles');
            setVehicles(response.data);
        } catch (err) {
            setError('Failed to fetch vehicles');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative pt-40 pb-32 px-4 overflow-hidden bg-gray-100 -mt-24">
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
                            <button
                                onClick={scrollToFleet}
                                className="px-10 py-5 bg-red-600 text-white font-black uppercase tracking-widest hover:bg-black transition-colors shadow-lg shadow-red-600/30"
                            >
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
                        <div className="space-y-2">
                            <p className="text-5xl font-black text-red-600">350</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Top Speed <span className="text-white">km/h</span></p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-5xl font-black text-red-600">2.8</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-gray-400">0-100 km/h <span className="text-white">sec</span></p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-5xl font-black text-red-600">V12</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Engine <span className="text-white">Turbo</span></p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-5xl font-black text-red-600">780</p>
                            <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Power <span className="text-white">HP</span></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Fleet Grid */}
            <section id="fleet" className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-16">
                        <h2 className="text-5xl sm:text-7xl font-black uppercase italic">
                            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Fleet</span>
                        </h2>
                        <div className="hidden md:flex gap-4">
                            <button className="w-12 h-12 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                                <ArrowRight className="w-5 h-5 rotate-180" />
                            </button>
                            <button className="w-12 h-12 bg-black text-white flex items-center justify-center hover:bg-red-600 border-2 border-black hover:border-red-600 transition-colors">
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="text-center py-20 text-2xl font-black uppercase animate-pulse">Loading machines...</div>
                    ) : error ? (
                        <div className="text-center text-red-600 py-20 text-2xl font-black uppercase">{error}</div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {vehicles.map(vehicle => (
                                <div
                                    key={vehicle.id}
                                    className="group cursor-pointer"
                                    onClick={() => navigate(`/book/${vehicle.id}`)}
                                >
                                    <div className="relative overflow-hidden bg-gray-100 aspect-[4/3] mb-6 border-b-4 border-transparent group-hover:border-red-600 transition-all">
                                        <img
                                            src={vehicle.image_url || "https://images.unsplash.com/photo-1592750475338-9e906c657640?auto=format&fit=crop&q=80&w=800"}
                                            alt={vehicle.name}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                                        />
                                        <div className="absolute top-0 right-0 bg-red-600 text-white px-4 py-2 font-black uppercase text-sm transform translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                                            Book Now
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-black uppercase italic mb-1">{vehicle.name}</h3>
                                    <p className="text-gray-500 font-medium">Starting at ${vehicle.price_per_day}/day</p>
                                </div>
                            ))}
                            {vehicles.length === 0 && (
                                <div className="col-span-full text-center py-20 text-gray-500 font-bold uppercase text-xl">
                                    No vehicles found.
                                </div>
                            )}
                        </div>
                    )}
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
                                Visit the website. Choose your beast. Conquer the road. It's that simple.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={scrollToFleet}
                                    className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors flex items-center justify-center gap-3"
                                >
                                    <Zap className="w-5 h-5" /> Book Now
                                </button>
                                <button className="px-8 py-4 border-2 border-white text-white font-black uppercase tracking-widest hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-3">
                                    <Play className="w-5 h-5" /> Google Play
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
