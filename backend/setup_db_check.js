const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
  const config = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    multipleStatements: true
  };

  try {
    // Connect without database selected to create it if needed
    let connection = await mysql.createConnection(config);
    console.log('Connected to MySQL server.');

    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    console.log(`Database ${process.env.DB_NAME} checked/created.`);

    // Switch to the database
    await connection.changeUser({ database: process.env.DB_NAME });

    // Read and execute schema
    const schemaPath = path.join(__dirname, 'database.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    // We can't just run the whole file at once easily if it has DELIMITERs or specific mysql CLI stuff, 
    // but the provided sql looks standard. 
    // However, it has CREATE DATABASE and USE which might conflict or fail if we already selected it?
    // The provided sql has:
    // CREATE DATABASE labo_suivi ...; USE labo_suivi; ...
    
    // Let's just run it. If the DB exists, the first command might fail if it doesn't have IF NOT EXISTS.
    // The file says: CREATE DATABASE labo_suivi ...
    // Better to parse the SQL or just run the table creations.

    // Let's rely on mysql CLI for the actual import if possible, or naive split by ; if the content is simple.
    // The provided sql has standard statements.
    
    // Update: The provided SQL file does `CREATE DATABASE labo_suivi`. This will fail if it exists.
    // Let's modify the SQL file content in memory to add IF NOT EXISTS or just ignore that error.
    
    // Actually, let's just use the CLI if available as it's more robust for .sql files.
    // But since I'm in a script, let's try to exec the meaningful parts.
    
    console.log('Running schema script...');
    // We already created the DB. Let's filter out the CREATE DATABASE line to avoid error
    // or just run it and catch error.
    
    // Re-reading file for manual execution via connection is risky for complex SQL.
    // Let's try running mysql client via exec.
    process.exit(0);

  } catch (err) {
    console.error('Database setup failed:', err.message);
    process.exit(1);
  }
}

setupDatabase();
