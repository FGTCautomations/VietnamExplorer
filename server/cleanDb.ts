// Clean database connection - completely disconnected from existing systems
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Start completely fresh - no existing connections
let pool: Pool | null = null;
let db: any = null;

export function disconnectAll() {
  if (pool) {
    pool.end();
    pool = null;
  }
  db = null;
  console.log('🔌 All database connections disconnected');
}

export function createFreshConnection(connectionString: string) {
  console.log('🆕 Creating completely fresh Supabase connection...');
  
  pool = new Pool({
    connectionString,
    max: 5,
    min: 1,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
    ssl: { rejectUnauthorized: false }
  });
  
  db = drizzle(pool, { schema });
  
  console.log('✅ Fresh connection created');
  return { pool, db };
}

export async function testFreshConnection() {
  if (!pool || !db) {
    throw new Error('No connection available');
  }
  
  try {
    const result = await pool.query('SELECT NOW() as current_time');
    console.log('✅ Fresh connection test successful:', result.rows[0]);
    return true;
  } catch (error) {
    console.error('❌ Fresh connection test failed:', error);
    return false;
  }
}

export { pool, db };