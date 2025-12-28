import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Plus, Edit, Trash2, User, Car, Activity, X } from 'lucide-react';

const Admin = () => {
    const [activeTab, setActiveTab] = useState('analytics');
    const [stats, setStats] = useState(null);
    const [vehicles, setVehicles] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal State
    const [showVehicleModal, setShowVehicleModal] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState(null);
    const [vehicleForm, setVehicleForm] = useState({
        name: '', type: '', price_per_day: '', image_url: '', fuel_type: '', transmission: '', seats: '', status: 'available'
    });

    // Driver Modal State
    const [showDriverModal, setShowDriverModal] = useState(false);
    const [driverForm, setDriverForm] = useState({
        name: '', license_number: '', status: 'available', image_url: '', rating: '5.0'
    });

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'analytics') {
                const response = await api.get('/analytics');
                setStats(response.data);
            } else if (activeTab === 'vehicles') {
                const response = await api.get('/vehicles');
                setVehicles(response.data);
            } else if (activeTab === 'drivers') {
                const response = await api.get('/drivers');
                setDrivers(response.data);
            } else if (activeTab === 'users') {
                const response = await api.get('/users');
                setUsers(response.data);
            } else if (activeTab === 'bookings') {
                const response = await api.get('/bookings');
                setBookings(response.data);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleVehicleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingVehicle) {
                await api.put(`/vehicles/${editingVehicle.id}`, vehicleForm);
            } else {
                await api.post('/vehicles', vehicleForm);
            }
            setShowVehicleModal(false);
            setEditingVehicle(null);
            setVehicleForm({ name: '', type: '', price_per_day: '', image_url: '', fuel_type: '', transmission: '', seats: '', status: 'available' });
            fetchData();
        } catch (error) {
            alert('Failed to save vehicle');
        }
    };

    const handleDriverSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/drivers', driverForm);
            setShowDriverModal(false);
            setDriverForm({ name: '', license_number: '', status: 'available', image_url: '', rating: '5.0' });
            fetchData();
        } catch (error) {
            alert('Failed to save driver');
        }
    };

    const handleDeleteVehicle = async (id) => {
        if (window.confirm('Are you sure you want to delete this vehicle?')) {
            try {
                await api.delete(`/vehicles/${id}`);
                fetchData();
            } catch (error) {
                alert('Failed to delete vehicle');
            }
        }
    };

    const openEditModal = (vehicle) => {
        setEditingVehicle(vehicle);
        setVehicleForm(vehicle);
        setShowVehicleModal(true);
    };

    const renderAnalytics = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-gray-500 text-sm font-medium">Total Revenue</h3>
                    <p className="text-3xl font-bold text-gray-900">${stats?.totalRevenue || 0}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
                    <p className="text-3xl font-bold text-gray-900">{stats?.totalBookings || 0}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="text-gray-500 text-sm font-medium">Active Vehicles</h3>
                    <p className="text-3xl font-bold text-gray-900">{stats?.activeVehicles || 0}</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Revenue Overview</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                            { name: 'Mon', revenue: 400 },
                            { name: 'Tue', revenue: 300 },
                            { name: 'Wed', revenue: 200 },
                            { name: 'Thu', revenue: 278 },
                            { name: 'Fri', revenue: 189 },
                            { name: 'Sat', revenue: 239 },
                            { name: 'Sun', revenue: 349 },
                        ]}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="revenue" fill="#3b82f6" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );

    const renderVehicles = () => (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Vehicle Fleet</h2>
                <button
                    onClick={() => { setEditingVehicle(null); setVehicleForm({ name: '', type: '', price_per_day: '', image_url: '', fuel_type: '', transmission: '', seats: '', status: 'available' }); setShowVehicleModal(true); }}
                    className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
                >
                    <Plus className="h-4 w-4" /> Add Vehicle
                </button>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {vehicles.map((vehicle) => (
                        <li key={vehicle.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                            <div className="flex items-center">
                                <img className="h-10 w-10 rounded-full object-cover" src={vehicle.image_url || 'https://via.placeholder.com/100'} alt="" />
                                <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{vehicle.name}</div>
                                    <div className="text-sm text-gray-500">{vehicle.type} • {vehicle.status}</div>
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <button onClick={() => openEditModal(vehicle)} className="text-gray-400 hover:text-blue-600"><Edit className="h-5 w-5" /></button>
                                <button onClick={() => handleDeleteVehicle(vehicle.id)} className="text-gray-400 hover:text-red-600"><Trash2 className="h-5 w-5" /></button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );

    const renderDrivers = () => (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Drivers</h2>
                <button
                    onClick={() => { setDriverForm({ name: '', license_number: '', status: 'available', image_url: '', rating: '5.0' }); setShowDriverModal(true); }}
                    className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
                >
                    <Plus className="h-4 w-4" /> Add Driver
                </button>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {drivers.map((driver) => (
                        <li key={driver.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                            <div className="flex items-center">
                                <img className="h-10 w-10 rounded-full object-cover" src={driver.image_url || 'https://via.placeholder.com/100'} alt="" />
                                <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{driver.name}</div>
                                    <div className="text-sm text-gray-500">License: {driver.license_number} • Rating: {driver.rating}</div>
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <button className="text-gray-400 hover:text-blue-600"><Edit className="h-5 w-5" /></button>
                                <button className="text-gray-400 hover:text-red-600"><Trash2 className="h-5 w-5" /></button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );

    const renderUsers = () => (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Registered Users</h2>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'admin' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(user.created_at).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const renderBookings = () => (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">All Bookings</h2>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {bookings.map((booking) => (
                            <tr key={booking.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">#{booking.id.slice(0, 8)}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{booking.users?.email || 'N/A'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.vehicles?.name || 'N/A'}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {new Date(booking.start_date).toLocaleDateString()} - {new Date(booking.end_date).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">${booking.total_price}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                        {booking.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>

            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 overflow-x-auto">
                    <button onClick={() => setActiveTab('analytics')} className={`${activeTab === 'analytics' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}>
                        <Activity className="h-4 w-4" /> Analytics
                    </button>
                    <button onClick={() => setActiveTab('vehicles')} className={`${activeTab === 'vehicles' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}>
                        <Car className="h-4 w-4" /> Vehicles
                    </button>
                    <button onClick={() => setActiveTab('drivers')} className={`${activeTab === 'drivers' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}>
                        <User className="h-4 w-4" /> Drivers
                    </button>
                    <button onClick={() => setActiveTab('users')} className={`${activeTab === 'users' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}>
                        <User className="h-4 w-4" /> Users
                    </button>
                    <button onClick={() => setActiveTab('bookings')} className={`${activeTab === 'bookings' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}>
                        <Activity className="h-4 w-4" /> Bookings
                    </button>
                </nav>
            </div>

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="mt-6">
                    {activeTab === 'analytics' && renderAnalytics()}
                    {activeTab === 'vehicles' && renderVehicles()}
                    {activeTab === 'drivers' && renderDrivers()}
                    {activeTab === 'users' && renderUsers()}
                    {activeTab === 'bookings' && renderBookings()}
                </div>
            )}

            {showVehicleModal && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
                    <div className="relative bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold">{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
                            <button onClick={() => setShowVehicleModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X className="h-6 w-6" />
                            </button>
                        </div>
                        <form onSubmit={handleVehicleSubmit} className="space-y-4">
                            <input type="text" placeholder="Vehicle Name" required className="w-full p-2 border rounded" value={vehicleForm.name} onChange={e => setVehicleForm({ ...vehicleForm, name: e.target.value })} />
                            <input type="text" placeholder="Type (e.g. SUV)" required className="w-full p-2 border rounded" value={vehicleForm.type} onChange={e => setVehicleForm({ ...vehicleForm, type: e.target.value })} />
                            <input type="number" placeholder="Price per Day" required className="w-full p-2 border rounded" value={vehicleForm.price_per_day} onChange={e => setVehicleForm({ ...vehicleForm, price_per_day: e.target.value })} />
                            <input type="text" placeholder="Image URL" className="w-full p-2 border rounded" value={vehicleForm.image_url} onChange={e => setVehicleForm({ ...vehicleForm, image_url: e.target.value })} />
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Fuel Type" className="w-full p-2 border rounded" value={vehicleForm.fuel_type} onChange={e => setVehicleForm({ ...vehicleForm, fuel_type: e.target.value })} />
                                <input type="text" placeholder="Transmission" className="w-full p-2 border rounded" value={vehicleForm.transmission} onChange={e => setVehicleForm({ ...vehicleForm, transmission: e.target.value })} />
                            </div>
                            <input type="number" placeholder="Seats" className="w-full p-2 border rounded" value={vehicleForm.seats} onChange={e => setVehicleForm({ ...vehicleForm, seats: e.target.value })} />
                            <select className="w-full p-2 border rounded" value={vehicleForm.status} onChange={e => setVehicleForm({ ...vehicleForm, status: e.target.value })}>
                                <option value="available">Available</option>
                                <option value="maintenance">Maintenance</option>
                                <option value="booked">Booked</option>
                            </select>
                            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Save Vehicle</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Driver Modal */}
            {showDriverModal && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center">
                    <div className="relative bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold">Add New Driver</h3>
                            <button onClick={() => setShowDriverModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X className="h-6 w-6" />
                            </button>
                        </div>
                        <form onSubmit={handleDriverSubmit} className="space-y-4">
                            <input type="text" placeholder="Driver Name" required className="w-full p-2 border rounded" value={driverForm.name} onChange={e => setDriverForm({ ...driverForm, name: e.target.value })} />
                            <input type="text" placeholder="License Number" required className="w-full p-2 border rounded" value={driverForm.license_number} onChange={e => setDriverForm({ ...driverForm, license_number: e.target.value })} />
                            <input type="text" placeholder="Image URL" className="w-full p-2 border rounded" value={driverForm.image_url} onChange={e => setDriverForm({ ...driverForm, image_url: e.target.value })} />
                            <input type="number" step="0.1" placeholder="Rating" className="w-full p-2 border rounded" value={driverForm.rating} onChange={e => setDriverForm({ ...driverForm, rating: e.target.value })} />
                            <select className="w-full p-2 border rounded" value={driverForm.status} onChange={e => setDriverForm({ ...driverForm, status: e.target.value })}>
                                <option value="available">Available</option>
                                <option value="busy">Busy</option>
                                <option value="off_duty">Off Duty</option>
                            </select>
                            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Save Driver</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
