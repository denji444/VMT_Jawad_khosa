import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-white flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow pt-24">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-black text-white pt-24 pb-12 border-t-8 border-red-600 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-16">
                        <div>
                            <span className="text-4xl font-black italic tracking-tighter uppercase">Unique<span className="text-red-600">.</span></span>
                            <p className="mt-4 text-gray-500 max-w-xs">
                                Premium car rental service for those who demand excellence.
                            </p>
                        </div>
                        <div className="flex gap-8">
                            <a href="#" className="text-gray-500 hover:text-red-600 font-bold uppercase tracking-wider transition-colors">Instagram</a>
                            <a href="#" className="text-gray-500 hover:text-red-600 font-bold uppercase tracking-wider transition-colors">Twitter</a>
                            <a href="#" className="text-gray-500 hover:text-red-600 font-bold uppercase tracking-wider transition-colors">Facebook</a>
                            <a href="#" className="text-gray-500 hover:text-red-600 font-bold uppercase tracking-wider transition-colors">YouTube</a>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-800 pt-12">
                        <div>
                            <h4 className="font-bold uppercase tracking-widest mb-6 text-red-600">Company</h4>
                            <ul className="space-y-3">
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">About</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Careers</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Press</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Blog</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold uppercase tracking-widest mb-6 text-red-600">Support</h4>
                            <ul className="space-y-3">
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Help Center</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Terms</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Privacy</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold uppercase tracking-widest mb-6 text-red-600">Fleet</h4>
                            <ul className="space-y-3">
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Sports</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Luxury</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">SUV</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Electric</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold uppercase tracking-widest mb-6 text-red-600">Locations</h4>
                            <ul className="space-y-3">
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">New York</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Los Angeles</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Miami</a></li>
                                <li><a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Las Vegas</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
