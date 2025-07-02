import pg from 'pg';

const { Client } = pg;

async function removeTest123Destinations() {
  const client = new Client({
    connectionString: process.env.SUPABASE_DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  
  try {
    await client.connect();
    console.log('✅ Connected to Supabase database');
    
    // First, check what test123 destinations exist
    const checkQuery = `SELECT id, slug, name_key FROM destinations WHERE slug = 'test123';`;
    const checkResult = await client.query(checkQuery);
    
    console.log('📋 Found test123 destinations:', checkResult.rows);
    
    if (checkResult.rows.length === 0) {
      console.log('✅ No test123 destinations found to remove');
      return;
    }
    
    // Delete test123 destinations
    const deleteQuery = `DELETE FROM destinations WHERE slug = 'test123';`;
    const deleteResult = await client.query(deleteQuery);
    
    console.log(`✅ Successfully removed ${deleteResult.rowCount} test123 destination(s)`);
    
    // Also remove test123 translations
    const deleteTranslationsQuery = `DELETE FROM translations WHERE key LIKE '%test123%';`;
    const translationResult = await client.query(deleteTranslationsQuery);
    
    console.log(`✅ Successfully removed ${translationResult.rowCount} test123 translation(s)`);
    
    console.log('🎉 Test123 destination cleanup complete!');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.end();
  }
}

removeTest123Destinations();