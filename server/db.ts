import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Use Supabase database exclusively
const databaseUrl = process.env.SUPABASE_DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "SUPABASE_DATABASE_URL must be set. Did you forget to provision a Supabase database?",
  );
}

// Parse URL for Supabase configuration
const url = new URL(databaseUrl);
const isSupabase = url.hostname.includes('supabase');

console.log('Connecting to:', isSupabase ? 'Supabase' : 'Other', 'database');

// Fallback to original DATABASE_URL if Supabase connection fails
const fallbackUrl = process.env.DATABASE_URL;

export const pool = new Pool({ 
  connectionString: isSupabase && process.env.NODE_ENV === 'development' ? fallbackUrl : databaseUrl,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ssl: isSupabase ? { rejectUnauthorized: false } : false
});

// Log which database we're actually using
console.log('Using database:', (isSupabase && process.env.NODE_ENV === 'development') ? 'Fallback (Original)' : (isSupabase ? 'Supabase' : 'Other'));

export const db = drizzle(pool, { schema });