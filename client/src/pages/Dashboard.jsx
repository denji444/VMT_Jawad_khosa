import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            fetchBookings();
        }
    }, [user]);

    const fetchBookings = async () => {
        try {
            const response = await api.get(`/bookings/user/${user.id}`);
            setBookings(response.data);
        } catch (err) {
            setError('Failed to fetch bookings');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'confirmed': return <CheckCircle className="h-5 w-5 text-green-600" />;
            case 'completed': return <CheckCircle className="h-5 w-5 text-blue-600" />;
            case 'cancelled': return <XCircle className="h-5 w-5 text-red-600" />;
            default: return <AlertCircle className="h-5 w-5 text-yellow-600" />;
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-100 text-green-800 border-green-600';
            case 'completed': return 'bg-blue-100 text-blue-800 border-blue-600';
            case 'cancelled': return 'bg-red-100 text-red-800 border-red-600';
            default: return 'bg-yellow-100 text-yellow-800 border-yellow-600';
        }
    };

    if (loading) return <div className="text-center py-20 text-2xl font-black uppercase animate-pulse">Loading dashboard...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-20">
            <div className="flex justify-between items-end border-b-4 border-black pb-4">
                <h1 className="text-5xl font-black uppercase italic tracking-tighter">
                    My <span className="text-red-600">Garage</span>
                </h1>
                <div className="text-lg font-bold uppercase tracking-widest text-gray-500">
                    Total Bookings: <span className="text-black">{bookings.length}</span>
                </div>
            </div>

            {error && <div className="bg-red-100 text-red-800 p-4 border-l-4 border-red-600 font-bold uppercase">{error}</div>}

            {bookings.length === 0 ? (
                <div className="bg-gray-100 p-16 text-center border-4 border-dashed border-gray-300">
                    <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-6" />
                    <h3 className="text-2xl font-black uppercase text-gray-900 mb-2">No bookings yet</h3>
                    <p className="text-gray-500 font-medium mb-8">You haven't experienced the thrill yet.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {bookings.map((booking) => (
                        <div key={booking.id} className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[12px_12px_0px_0px_rgba(220,38,38,1)] transition-all duration-300">
                            <div className="flex flex-col md:flex-row gap-6 items-center">
                                <div className="flex-shrink-0 w-full md:w-48 h-32 bg-gray-100 overflow-hidden border-2 border-black">
                                    <img
                                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                        src={booking.vehicles?.image_url || 'https://via.placeholder.com/200'}
                                        alt={booking.vehicles?.name}
                                    />
                                </div>

                                <div className="flex-grow text-center md:text-left space-y-2">
                                    <h3 className="text-2xl font-black uppercase italic">{booking.vehicles?.name}</h3>
                                    <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600 font-bold uppercase text-sm">
                                        <Calendar className="h-4 w-4" />
                                        {format(new Date(booking.start_date), 'MMM d, yyyy')} - {format(new Date(booking.end_date), 'MMM d, yyyy')}
                                    </div>
                                </div>

                                <div className="flex flex-col items-center md:items-end gap-4 min-w-[150px]">
                                    <div className={`px-4 py-1 border-2 font-black uppercase text-xs tracking-widest ${getStatusClass(booking.status)}`}>
                                        <span className="flex items-center gap-2">
                                            {getStatusIcon(booking.status)}
                                            {booking.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xl font-black">
                                        <DollarSign className="h-5 w-5 text-red-600" />
                                        {booking.total_price}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
