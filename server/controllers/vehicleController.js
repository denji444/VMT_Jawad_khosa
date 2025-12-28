const supabase = require('../config/supabase');

// Get all vehicles with filters
const getVehicles = async (req, res) => {
    const { type, status, minPrice, maxPrice, search } = req.query;

    try {
        let query = supabase.from('vehicles').select('*');

        if (type) query = query.eq('type', type);
        if (status) query = query.eq('status', status);
        if (minPrice) query = query.gte('price_per_day', minPrice);
        if (maxPrice) query = query.lte('price_per_day', maxPrice);
        if (search) query = query.ilike('name', `%${search}%`);

        const { data, error } = await query;

        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get single vehicle
const getVehicleById = async (req, res) => {
    const { id } = req.params;

    try {
        const { data, error } = await supabase
            .from('vehicles')
            .select('*')
            .eq('id', id)
            .single();

        if (error) throw error;
        if (!data) return res.status(404).json({ message: 'Vehicle not found' });

        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create vehicle (Admin only)
const createVehicle = async (req, res) => {
    const { name, type, image_url, price_per_day, fuel_type, transmission, seats, status } = req.body;

    try {
        const { data, error } = await supabase
            .from('vehicles')
            .insert([{ name, type, image_url, price_per_day, fuel_type, transmission, seats, status }])
            .select();

        if (error) throw error;
        res.status(201).json(data[0]);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update vehicle (Admin only)
const updateVehicle = async (req, res) => {
    const { id } = req.params;
    const updates = req.body;

    try {
        const { data, error } = await supabase
            .from('vehicles')
            .update(updates)
            .eq('id', id)
            .select();

        if (error) throw error;
        res.json(data[0]);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete vehicle (Admin only)
const deleteVehicle = async (req, res) => {
    const { id } = req.params;

    try {
        const { error } = await supabase
            .from('vehicles')
            .delete()
            .eq('id', id);

        if (error) throw error;
        res.json({ message: 'Vehicle deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getVehicles,
    getVehicleById,
    createVehicle,
    updateVehicle,
    deleteVehicle
};
