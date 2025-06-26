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

export const pool = new Pool({ 
  connectionString: databaseUrl,
  max: 10,
  idleTimeoutMillis: 20000,
  connectionTimeoutMillis: 20000,
  keepAlive: true,
  keepAliveInitialDelayMillis: 0,
  ssl: isSupabase ? { rejectUnauthorized: false } : false
});

export const db = drizzle(pool, { schema });