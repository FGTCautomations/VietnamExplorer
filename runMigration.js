// Direct migration execution script
const { migrateToSupabase } = require('./server/migrateToSupabase.ts');

async function runMigration() {
  try {
    console.log('🚀 Starting database migration from DATABASE_URL to Supabase...');
    
    const result = await migrateToSupabase();
    
    console.log('✅ Migration completed successfully!');
    console.log('Result:', result);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

runMigration();