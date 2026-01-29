const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testUserCreation() {
    try {
        // 1. Login as admin
        console.log('Logging in as admin...');
        const loginResp = await axios.post(`${API_URL}/utilisateurs/login`, {
            email: 'admin@test.com',
            mot_de_passe: 'password123'
        });

        const token = loginResp.data.token;
        console.log('Login successful.');

        // 2. Create User with payload mimicking frontend
        // Frontend State: { nom: "", prenom: "", email: "", motdepasse: "", role: "DOCTORANT", filiere: "", specialite: "", telephone: "", matricule: "", photo: null }
        // If user fills simple fields:

        const payload = {
            nom: "TestDoctorant",
            prenom: "FrontendSim",
            email: `sim${Date.now()}@test.com`,
            motdepasse: "pass123",
            role: "DOCTORANT",
            filiere: "Informatique",
            specialite: "IA",
            telephone: "01020304",
            matricule: "MAT123",
            photo: null
        };

        console.log('Creating user with payload:', payload);

        const createResp = await axios.post(
            `${API_URL}/utilisateurs`,
            payload,
            { headers: { Authorization: `Bearer ${token}` } }
        );

        console.log('User created successfully:', createResp.data);

    } catch (error) {
        if (error.response) {
            console.error('Error:', error.response.status, error.response.data);
        } else {
            console.error('Error:', error.message);
        }
    }
}

testUserCreation();
