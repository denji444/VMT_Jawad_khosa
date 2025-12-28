const supabase = require('../config/supabase');

// Get all drivers
const getDrivers = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('drivers')
            .select('*');

        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create driver (Admin)
const createDriver = async (req, res) => {
    const { name, license_number, status, image_url } = req.body;

    try {
        const { data, error } = await supabase
            .from('drivers')
            .insert([{ name, license_number, status, image_url }])
            .select();

        if (error) throw error;
        res.status(201).json(data[0]);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = { getDrivers, createDriver };
