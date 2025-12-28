const supabase = require('../config/supabase');

// Get dashboard stats
const getStats = async (req, res) => {
    try {
        // This is a simplified version. In a real app, you'd use aggregation queries or RPCs.

        // Total Bookings
        const { count: totalBookings, error: bookingError } = await supabase
            .from('bookings')
            .select('*', { count: 'exact', head: true });

        // Total Revenue (Need to fetch all and sum, or use RPC)
        const { data: revenueData, error: revenueError } = await supabase
            .from('bookings')
            .select('total_price');

        const totalRevenue = revenueData ? revenueData.reduce((sum, b) => sum + (b.total_price || 0), 0) : 0;

        // Active Vehicles
        const { count: activeVehicles, error: vehicleError } = await supabase
            .from('vehicles')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'available');

        if (bookingError || revenueError || vehicleError) throw new Error('Error fetching stats');

        res.json({
            totalBookings,
            totalRevenue,
            activeVehicles
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { getStats };
