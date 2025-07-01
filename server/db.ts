import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Fresh Supabase connection with exact format
const projectRef = 'wakwpailldteitdgxina';
const password = 'm9hD^SCJ54$JdPNe';
const freshConnectionString = `postgresql://postgres:${password}@db.${projectRef}.supabase.co:5432/postgres`;

console.log('🆕 Building completely fresh Supabase connection...');
console.log(`📍 Project: ${projectRef}`);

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