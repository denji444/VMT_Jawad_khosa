const supabase = require('../config/supabase');

// Create a new booking
const createBooking = async (req, res) => {
    const { user_id, vehicle_id, driver_id, start_date, end_date, total_price } = req.body;

    try {
        // Check if vehicle is available for these dates (simplified check)
        // In a real app, we'd query existing bookings for overlap

        const { data, error } = await supabase
            .from('bookings')
            .insert([{ user_id, vehicle_id, driver_id, start_date, end_date, total_price, status: 'pending' }])
            .select();

        if (error) throw error;
        res.status(201).json(data[0]);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get bookings for a user
const getUserBookings = async (req, res) => {
    const { userId } = req.params;

    try {
        const { data, error } = await supabase
            .from('bookings')
            .select('*, vehicles(*), drivers(*)')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all bookings (Admin)
const getAllBookings = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('bookings')
            .select('*, users(email), vehicles(name), drivers(name)')
            .order('created_at', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createBooking,
    getUserBookings,
    getAllBookings
};
