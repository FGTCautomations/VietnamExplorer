import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Build fresh connection string from provided credentials
const projectRef = 'wakwpailldteitdgxina';
const password = 'm9hD^SCJ54$JdPNe';

// Try multiple connection formats
const connectionStrings = [
  `postgresql://postgres.${projectRef}:${password}@aws-0-us-west-1.pooler.supabase.com:6543/postgres`,
  `postgresql://postgres:${password}@db.${projectRef}.supabase.co:5432/postgres`,
  `postgresql://postgres:${password}@aws-0-us-west-1.pooler.supabase.com:5432/postgres?user=postgres.${projectRef}&password=${password}`
];

let freshConnectionString = connectionStrings[0]; // Start with pooler format

console.log('🆕 Building completely fresh Supabase connection...');
console.log(`📍 Project: ${projectRef}`);

// Create brand new connection pool
const freshPool = new Pool({
  connectionString: freshConnectionString,
  max: 8,
  min: 2,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 8000,
  ssl: { rejectUnauthorized: false },
  keepAlive: true
});

// Event monitoring for the fresh connection
freshPool.on('connect', () => {
  console.log('✅ Fresh Supabase connection established');
});

freshPool.on('error', (err) => {
  console.error('❌ Fresh connection error:', err.message);
});

// Create fresh Drizzle instance
const freshDb = drizzle(freshPool, { schema });

// Test the fresh connection
async function testFreshConnection() {
  try {
    console.log('🔍 Testing fresh connection...');
    const client = await freshPool.connect();
    const result = await client.query('SELECT NOW() as current_time, version() as postgres_version');
    client.release();
    console.log('✅ Fresh connection test successful:', result.rows[0]);
    return true;
  } catch (error) {
    console.error('💥 Fresh connection test failed:', error);
    return false;
  }
}

export { freshPool, freshDb, testFreshConnection };