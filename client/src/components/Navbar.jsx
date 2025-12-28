import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-sm border-b-4 border-red-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="text-3xl font-black italic tracking-tighter uppercase">
                            Unique<span className="text-red-600">.</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center gap-12">
                        <Link to="/" className="text-lg font-bold uppercase tracking-wider hover:text-red-600 transition-colors">Cars</Link>
                        <Link to="/about" className="text-lg font-bold uppercase tracking-wider hover:text-red-600 transition-colors">About</Link>
                        <Link to="/service" className="text-lg font-bold uppercase tracking-wider hover:text-red-600 transition-colors">Service</Link>
                        {user && (
                            <Link to="/dashboard" className="text-lg font-bold uppercase tracking-wider hover:text-red-600 transition-colors">Dashboard</Link>
                        )}
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="font-bold uppercase">{user.name}</span>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 hover:text-red-600 transition-colors"
                                >
                                    <LogOut className="w-6 h-6" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="text-lg font-bold uppercase tracking-wider hover:text-red-600 transition-colors">Login</Link>
                                <button className="px-8 py-3 bg-black text-white text-sm font-black uppercase tracking-widest hover:bg-red-600 transition-colors skew-x-[-10deg]">
                                    <span className="block skew-x-[10deg]">Book Now</span>
                                </button>
                            </div>
                        )}
                    </div>

                    <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t-4 border-red-600 absolute w-full left-0 top-24 shadow-xl">
                    <div className="px-4 pt-2 pb-8 space-y-4">
                        <Link to="/" className="block text-xl font-black uppercase tracking-wider hover:text-red-600">Cars</Link>
                        <Link to="/about" className="block text-xl font-black uppercase tracking-wider hover:text-red-600">About</Link>
                        <Link to="/service" className="block text-xl font-black uppercase tracking-wider hover:text-red-600">Service</Link>
                        {user ? (
                            <>
                                <Link to="/dashboard" className="block text-xl font-black uppercase tracking-wider hover:text-red-600">Dashboard</Link>
                                <button onClick={handleLogout} className="block text-xl font-black uppercase tracking-wider hover:text-red-600 text-left w-full">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="block text-xl font-black uppercase tracking-wider hover:text-red-600">Login</Link>
                                <Link to="/register" className="block text-xl font-black uppercase tracking-wider hover:text-red-600">Register</Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
