const { Pool } = require('pg');

// CockroachDB connection configuration
const pool = new Pool({
  user: process.env.DB_USER || 'root',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'defaultdb',
  password: process.env.DB_PASSWORD || '',
  port: process.env.DB_PORT || 26257,
  ssl: false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

// Test database connection
pool.on('connect', () => {
  console.log('Connected to CockroachDB');
});

pool.on('error', (err) => {
  console.error('Database connection error:', err);
});

module.exports = pool;
