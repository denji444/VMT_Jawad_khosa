const axios = require('axios');

async function registerAdmin() {
    try {
        const response = await axios.post('http://localhost:5000/api/auth/register', {
            email: 'admin@unique.com',
            password: 'password123',
            role: 'admin'
        });
        console.log('Admin registered:', response.data);
    } catch (error) {
        if (error.response) {
            console.error('Error:', error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

registerAdmin();
