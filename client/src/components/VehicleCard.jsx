import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Fuel, Gauge, Settings } from 'lucide-react';

const VehicleCard = ({ vehicle }) => {
    return (
        <div className="group cursor-pointer">
            <div className="relative overflow-hidden bg-gray-100 aspect-[4/3] mb-6 border-b-4 border-transparent group-hover:border-red-600 transition-all">
                <img
                    src={vehicle.image_url || 'https://via.placeholder.com/400x300'}
                    alt={vehicle.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-0 right-0 bg-red-600 text-white px-4 py-2 font-black uppercase text-sm transform translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                    Book Now
                </div>
            </div>

            <div className="flex justify-between items-end mb-2">
                <h3 className="text-2xl font-black uppercase italic">{vehicle.name}</h3>
                <p className="text-red-600 font-black text-xl">${vehicle.price_per_day}<span className="text-sm text-gray-500 font-medium ml-1">/day</span></p>
            </div>

            <div className="flex gap-4 text-gray-500 text-sm font-medium mb-4">
                <span className="flex items-center gap-1"><Users size={16} /> {vehicle.seats}</span>
                <span className="flex items-center gap-1"><Fuel size={16} /> {vehicle.fuel_type}</span>
                <span className="flex items-center gap-1"><Settings size={16} /> {vehicle.transmission}</span>
            </div>

            <Link
                to={`/vehicles/${vehicle.id}`}
                className="block w-full py-3 bg-black text-white text-center font-black uppercase tracking-widest hover:bg-red-600 transition-colors skew-x-[-10deg]"
            >
                <span className="block skew-x-[10deg]">View Details</span>
            </Link>
        </div>
    );
};

export default VehicleCard;
