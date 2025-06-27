import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Try Supabase connection first, fallback to existing database
const supabaseUrl = process.env.SUPABASE_DATABASE_URL || process.env.SUPABASE_CONNECTION_STRING;
const fallbackUrl = process.env.DATABASE_URL;

// Use the provided Supabase database URL directly
let databaseUrl = supabaseUrl || fallbackUrl;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL or SUPABASE_DATABASE_URL must be set. Please set up your Supabase database connection.",
  );
}

console.log('Connecting to database...');
console.log('Using database:', databaseUrl.includes('supabase') ? 'Supabase' : 'Fallback database');

export const pool = new Pool({ 
  connectionString: databaseUrl,
  max: 5,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 10000,
  acquireTimeoutMillis: 10000,
  allowExitOnIdle: true,
  ssl: databaseUrl?.includes('supabase') ? { rejectUnauthorized: false } : false
});

export const db = drizzle(pool, { schema });