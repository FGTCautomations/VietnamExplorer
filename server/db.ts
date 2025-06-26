import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Try Supabase connection first, fallback to existing database
const supabaseUrl = process.env.SUPABASE_DATABASE_URL || process.env.SUPABASE_CONNECTION_STRING;
const fallbackUrl = process.env.DATABASE_URL;

// Construct Supabase URL with provided password
const supabasePassword = process.env.SUPABASE_DATABASE_PASSWORD;
const constructedSupabaseUrl = supabasePassword 
  ? `postgresql://postgres.wakwpailldteitdgxina:${supabasePassword}@aws-0-us-west-1.pooler.supabase.com:6543/postgres`
  : null;

let databaseUrl = supabaseUrl || constructedSupabaseUrl || fallbackUrl;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL or SUPABASE_DATABASE_URL must be set. Please set up your Supabase database connection.",
  );
}

console.log('Connecting to database...');
console.log('Using database:', databaseUrl.includes('supabase') ? 'Supabase' : 'Fallback database');

export const pool = new Pool({ 
  connectionString: databaseUrl,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
  ssl: { rejectUnauthorized: false } // Always use SSL for Supabase
});

export const db = drizzle(pool, { schema });