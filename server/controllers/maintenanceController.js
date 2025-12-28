const supabase = require('../config/supabase');

// Get maintenance logs
const getMaintenanceLogs = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('maintenance_logs')
            .select('*, vehicles(name)')
            .order('date', { ascending: false });

        if (error) throw error;
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Add maintenance log
const addMaintenanceLog = async (req, res) => {
    const { vehicle_id, description, cost, date } = req.body;

    try {
        const { data, error } = await supabase
            .from('maintenance_logs')
            .insert([{ vehicle_id, description, cost, date }])
            .select();

        if (error) throw error;

        // Optionally update vehicle status to 'maintenance'
        await supabase.from('vehicles').update({ status: 'maintenance' }).eq('id', vehicle_id);

        res.status(201).json(data[0]);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = { getMaintenanceLogs, addMaintenanceLog };
