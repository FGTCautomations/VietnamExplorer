import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Use the working SUPABASE_DATABASE_URL environment variable
const freshConnectionString = process.env.SUPABASE_DATABASE_URL;

if (!freshConnectionString) {
  throw new Error('SUPABASE_DATABASE_URL environment variable is required');
}

console.log('🆕 Using working SUPABASE_DATABASE_URL connection...');

// Create optimized connection pool for Supabase
export const pool = new Pool({
  connectionString: freshConnectionString,
  max: 8,
  min: 2,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 8000,
  ssl: { rejectUnauthorized: false },
  keepAlive: true
});

// Monitor connection events
pool.on('connect', () => {
  console.log('✅ Fresh Supabase connection established');
});

pool.on('error', (err) => {
  console.error('❌ Fresh connection error:', err.message);
});

export const db = drizzle(pool, { schema });

// Test the fresh connection
export async function testConnection() {
  try {
    console.log('🔍 Testing fresh connection...');
    const client = await pool.connect();
    const result = await client.query('SELECT NOW() as current_time, version() as postgres_version');
    client.release();
    console.log('✅ Fresh connection test successful:', result.rows[0]);
    return true;
  } catch (error) {
    console.error('💥 Fresh connection test failed:', error);
    return false;
  }
}