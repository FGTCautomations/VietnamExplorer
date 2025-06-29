import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Use Supabase database for translations and main data, with Neon fallback
const supabaseUrl = process.env.SUPABASE_DATABASE_URL;
const neonUrl = process.env.DATABASE_URL;
const databaseUrl = supabaseUrl || neonUrl;

if (!databaseUrl) {
  throw new Error(
    "Either SUPABASE_DATABASE_URL or DATABASE_URL must be set.",
  );
}

console.log('Connecting to database...');
console.log('Using database:', supabaseUrl ? 'Supabase' : 'Neon (fallback)');

export const pool = new Pool({ 
  connectionString: databaseUrl,
  max: 20,
  min: 1,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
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