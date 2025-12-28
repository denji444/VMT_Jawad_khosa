import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Calendar, DollarSign, CheckCircle } from 'lucide-react';
import { differenceInDays } from 'date-fns';

const BookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [vehicle, setVehicle] = useState(null);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [totalPrice, setTotalPrice] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchVehicle();
    }, [id]);

    useEffect(() => {
        if (startDate && endDate && vehicle) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            const days = differenceInDays(end, start);

            if (days > 0) {
                setTotalPrice(days * vehicle.price_per_day);
            } else {
                setTotalPrice(0);
            }
        }
    }, [startDate, endDate, vehicle]);

    const fetchVehicle = async () => {
        try {
            const response = await api.get(`/vehicles/${id}`);
            setVehicle(response.data);
        } catch (err) {
            setError('Failed to fetch vehicle details');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            await api.post('/bookings', {
                user_id: user.id,
                vehicle_id: vehicle.id,
                start_date: startDate,
                end_date: endDate,
                total_price: totalPrice
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Booking failed');
        }
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;
    if (!vehicle) return <div className="text-center py-10">Vehicle not found</div>;

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
            <div className="md:flex">
                <div className="md:flex-shrink-0">
                    <img
                        className="h-48 w-full object-cover md:h-full md:w-96"
                        src={vehicle.image_url || 'https://via.placeholder.com/400x300'}
                        alt={vehicle.name}
                    />
                </div>
                <div className="p-8 w-full">
                    <div className="uppercase tracking-wide text-sm text-blue-500 font-semibold">{vehicle.type}</div>
                    <h1 className="block mt-1 text-lg leading-tight font-medium text-black">{vehicle.name}</h1>
                    <p className="mt-2 text-gray-500">
                        {vehicle.seats} Seats • {vehicle.transmission} • {vehicle.fuel_type}
                    </p>
                    <div className="mt-4 flex items-center text-gray-900">
                        <DollarSign className="h-5 w-5 text-green-500 mr-1" />
                        <span className="text-2xl font-bold">${vehicle.price_per_day}</span>
                        <span className="text-gray-500 ml-1">/ day</span>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Start Date</label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Calendar className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="date"
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                        className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2 border"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">End Date</label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Calendar className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type="date"
                                        required
                                        min={startDate || new Date().toISOString().split('T')[0]}
                                        className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md p-2 border"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {totalPrice > 0 && (
                            <div className="bg-blue-50 p-4 rounded-md">
                                <div className="flex justify-between items-center">
                                    <span className="text-blue-900 font-medium">Total Price:</span>
                                    <span className="text-2xl font-bold text-blue-900">${totalPrice}</span>
                                </div>
                            </div>
                        )}

                        {error && <div className="text-red-500 text-sm">{error}</div>}

                        <button
                            type="submit"
                            disabled={!startDate || !endDate || totalPrice <= 0}
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                            Confirm Booking
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
