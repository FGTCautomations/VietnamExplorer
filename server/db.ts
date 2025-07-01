import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Fresh Supabase connection setup
const supabaseUrl = process.env.SUPABASE_DATABASE_URL;

if (!supabaseUrl) {
  throw new Error(
    "SUPABASE_DATABASE_URL environment variable must be set for database connection"
  );
}

console.log('🔄 Setting up fresh Supabase database connection...');

// Create a new connection pool with optimized settings for Supabase
export const pool = new Pool({ 
  connectionString: supabaseUrl,
  max: 10,                    // Reduced pool size for stability
  min: 2,                     // Minimum connections
  idleTimeoutMillis: 60000,   // 1 minute idle timeout
  connectionTimeoutMillis: 5000, // 5 second connection timeout
  allowExitOnIdle: false,
  keepAlive: true,
  ssl: { rejectUnauthorized: false }
});

// Add comprehensive connection monitoring
pool.on('connect', (client) => {
  console.log('✅ Supabase database connection established');
});

pool.on('acquire', () => {
  console.log('📋 Database connection acquired from pool');
});

pool.on('error', (err) => {
  console.error('❌ Database pool error:', err.message);
});

pool.on('remove', () => {
  console.log('🗑️ Database connection removed from pool');
});

// Test connection on startup
pool.connect()
  .then(client => {
    console.log('🎯 Initial Supabase connection test successful');
    client.release();
  })
  .catch(err => {
    console.error('💥 Initial Supabase connection test failed:', err.message);
  });

export const db = drizzle(pool, { schema });

// Export a function to test database connectivity
export async function testConnection() {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW() as current_time');
    client.release();
    console.log('🔍 Database connectivity test passed:', result.rows[0]);
    return true;
  } catch (error) {
    console.error('🚨 Database connectivity test failed:', error);
    return false;
  }
}