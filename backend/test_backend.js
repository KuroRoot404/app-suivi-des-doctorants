const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testBackend() {
    try {
        // 1. Login
        console.log('Logging in...');
        const loginResp = await axios.post(`${API_URL}/utilisateurs/login`, {
            email: 'admin@test.com',
            mot_de_passe: 'password123'
        });

        const token = loginResp.data.token;
        console.log('Login successful. Token obtained.');

        // 2. Assign Encadreur
        // Encadreur ID 4 (Toure), Doctorant ID 2 (Coulibaly)
        console.log('Assigning Encadreur...');
        const assignResp = await axios.post(
            `${API_URL}/encadrements`,
            { encadreur_id: 4, doctorant_id: 2 },
            { headers: { Authorization: `Bearer ${token}` } }
        );

        console.log('Assignment response:', assignResp.data);

    } catch (error) {
        if (error.response) {
            console.error('Error:', error.response.status, error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

testBackend();
