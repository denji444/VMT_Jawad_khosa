import React, { useState } from 'react';
import { MapPin, Navigation, DollarSign } from 'lucide-react';

const TripPlanner = () => {
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [distance, setDistance] = useState(null);
    const [fuelPrice, setFuelPrice] = useState(1.5); // Default price per liter/gallon
    const [fuelEfficiency, setFuelEfficiency] = useState(10); // km/l or mpg
    const [estimatedCost, setEstimatedCost] = useState(null);

    const calculateTrip = (e) => {
        e.preventDefault();
        // Mock distance calculation (random between 50 and 500 km)
        // In a real website, use Google Maps API or similar
        const mockDistance = Math.floor(Math.random() * 450) + 50;
        setDistance(mockDistance);

        const cost = (mockDistance / fuelEfficiency) * fuelPrice;
        setEstimatedCost(cost.toFixed(2));
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="bg-white rounded-lg shadow-md p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Navigation className="h-6 w-6 mr-2 text-blue-600" />
                    Trip Planner
                </h1>

                <form onSubmit={calculateTrip} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Origin</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    required
                                    className="pl-10 w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                    placeholder="City, Address"
                                    value={origin}
                                    onChange={(e) => setOrigin(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    required
                                    className="pl-10 w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                    placeholder="City, Address"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Fuel Price (per unit)</label>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    type="number"
                                    step="0.01"
                                    className="pl-10 w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                    value={fuelPrice}
                                    onChange={(e) => setFuelPrice(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Efficiency (km/l)</label>
                            <input
                                type="number"
                                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500"
                                value={fuelEfficiency}
                                onChange={(e) => setFuelEfficiency(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors font-medium"
                    >
                        Calculate Estimate
                    </button>
                </form>
            </div>

            {distance && (
                <div className="bg-blue-50 rounded-lg p-6 border border-blue-100">
                    <h2 className="text-xl font-semibold text-blue-900 mb-4">Trip Estimate</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        <div className="bg-white p-4 rounded shadow-sm">
                            <p className="text-sm text-gray-500">Distance</p>
                            <p className="text-2xl font-bold text-gray-900">{distance} km</p>
                        </div>
                        <div className="bg-white p-4 rounded shadow-sm">
                            <p className="text-sm text-gray-500">Fuel Needed</p>
                            <p className="text-2xl font-bold text-gray-900">{(distance / fuelEfficiency).toFixed(1)} L</p>
                        </div>
                        <div className="bg-white p-4 rounded shadow-sm">
                            <p className="text-sm text-gray-500">Estimated Cost</p>
                            <p className="text-2xl font-bold text-green-600">${estimatedCost}</p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-4 text-center">
                        *Estimates are based on average conditions. Actual results may vary.
                    </p>
                </div>
            )}
        </div>
    );
};

export default TripPlanner;
