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

// Log connection attempt for debugging
console.log('Attempting to connect to database:', databaseUrl.includes('supabase.com') ? 'Supabase' : 'Other');

export const pool = new Pool({ 
  connectionString: databaseUrl,
  max: 5,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 5000,
  ssl: databaseUrl.includes('supabase.com') ? { rejectUnauthorized: false } : false
});

export const db = drizzle(pool, { schema });