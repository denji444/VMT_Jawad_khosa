import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        const result = await register(email, password);
        if (result.success) {
            navigate('/login'); // Or auto-login
        } else {
            setError(result.error);
        }
    };

    return (
        <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-2/3 h-full bg-gray-100 skew-x-[-20deg] translate-x-1/3 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-full bg-red-600 skew-x-[-20deg] -translate-x-1/2 -z-10 opacity-10"></div>

            <div className="max-w-md w-full space-y-8 bg-white p-10 border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] relative z-10">
                <div>
                    <h2 className="mt-6 text-center text-4xl font-black uppercase italic tracking-tighter">
                        Create Account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 font-bold uppercase tracking-widest">
                        Join the elite
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="email-address" className="sr-only">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="appearance-none relative block w-full px-4 py-3 border-2 border-gray-200 placeholder-gray-400 text-gray-900 focus:outline-none focus:border-red-600 focus:z-10 sm:text-sm font-bold uppercase transition-colors"
                                placeholder="EMAIL ADDRESS"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                className="appearance-none relative block w-full px-4 py-3 border-2 border-gray-200 placeholder-gray-400 text-gray-900 focus:outline-none focus:border-red-600 focus:z-10 sm:text-sm font-bold uppercase transition-colors"
                                placeholder="PASSWORD"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
                            <input
                                id="confirm-password"
                                name="confirm-password"
                                type="password"
                                autoComplete="new-password"
                                required
                                className="appearance-none relative block w-full px-4 py-3 border-2 border-gray-200 placeholder-gray-400 text-gray-900 focus:outline-none focus:border-red-600 focus:z-10 sm:text-sm font-bold uppercase transition-colors"
                                placeholder="CONFIRM PASSWORD"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="text-red-600 text-sm text-center font-bold uppercase">
                            {error}
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-black uppercase tracking-widest text-white bg-black hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors skew-x-[-5deg]"
                        >
                            <span className="skew-x-[5deg]">Register</span>
                        </button>
                    </div>
                    <div className="text-center">
                        <Link to="/login" className="text-sm font-bold uppercase tracking-widest text-gray-500 hover:text-red-600 transition-colors">
                            Already have an account? <span className="text-black underline decoration-2 decoration-red-600 underline-offset-4">Sign in</span>
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
