const supabase = require('../config/supabase');

// Register User
const register = async (req, res) => {
    const { email, password, role } = req.body;

    try {
        // 1. Sign up with Supabase Auth
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
        });

        if (authError) throw authError;

        if (authData.user) {
            // 2. Insert into our users table
            const { error: dbError } = await supabase
                .from('users')
                .insert([
                    {
                        id: authData.user.id,
                        email: email,
                        password_hash: 'managed_by_supabase', // We don't store password, Supabase does
                        role: role || 'user'
                    }
                ]);

            if (dbError) throw dbError;
        }

        res.status(201).json({ message: 'User registered successfully', user: authData.user });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Login User
const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) throw error;

        // Fetch user role from our table
        const { data: userData, error: userError } = await supabase
            .from('users')
            .select('role')
            .eq('id', data.user.id)
            .single();

        if (userError) throw userError;

        res.json({
            message: 'Login successful',
            token: data.session.access_token,
            user: { ...data.user, role: userData.role }
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = { register, login };
