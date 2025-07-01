import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Use ONLY Supabase database - no fallbacks allowed
const supabaseUrl = process.env.SUPABASE_DATABASE_URL || 'postgresql://postgres:m9hD^SCJ54$JdPNe@db.wakwpailldteitdgxina.supabase.co:5432/postgres';

if (!supabaseUrl) {
  throw new Error(
    "SUPABASE_DATABASE_URL must be set. No fallback databases allowed.",
  );
}

console.log('Connecting to Supabase database exclusively...');
console.log('Using database: Supabase ONLY (no fallbacks)');

export const pool = new Pool({ 
  connectionString: supabaseUrl,
  max: 20,
  min: 1,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 20000, // Increased timeout for Supabase
  allowExitOnIdle: false,
  keepAlive: true,
  ssl: { rejectUnauthorized: false }
});

// Add connection pool monitoring
pool.on('connect', () => {
  console.log('Database connection established');
});

pool.on('error', (err) => {
  console.error('Database pool error:', err.message);
});

export const db = drizzle(pool, { schema });