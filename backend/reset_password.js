const pool = require('./config/database');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function resetPassword() {
    try {
        const hashedPassword = await bcrypt.hash('password123', 10);
        const connection = await pool.getConnection();
        await connection.query('UPDATE utilisateurs SET mot_de_passe = ? WHERE email = ?', [hashedPassword, 'admin@test.com']);
        connection.release();
        console.log('Password reset successfully.');
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

resetPassword();
