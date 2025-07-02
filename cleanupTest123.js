import pg from 'pg';

const { Client } = pg;

async function cleanupAllTest123() {
  const client = new Client({
    connectionString: process.env.SUPABASE_DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  
  try {
    await client.connect();
    console.log('✅ Connected to Supabase database');
    
    // First, check what test123 destinations exist
    const checkQuery = `SELECT id, slug, name_key FROM destinations WHERE slug = 'test123' OR name_key LIKE '%test123%';`;
    const checkResult = await client.query(checkQuery);
    
    console.log('📋 Found test123 destinations:', checkResult.rows);
    
    if (checkResult.rows.length === 0) {
      console.log('✅ No test123 destinations found to remove');
      return;
    }
    
    // Delete by specific conditions to handle nulls
    const deleteQuery1 = `DELETE FROM destinations WHERE slug = 'test123' AND id = 2000;`;
    const deleteResult1 = await client.query(deleteQuery1);
    console.log(`✅ Removed ${deleteResult1.rowCount} test123 destination with ID 2000`);
    
    const deleteQuery2 = `DELETE FROM destinations WHERE slug = 'test123' AND id IS NULL;`;
    const deleteResult2 = await client.query(deleteQuery2);
    console.log(`✅ Removed ${deleteResult2.rowCount} test123 destination with NULL ID`);
    
    const deleteQuery3 = `DELETE FROM destinations WHERE name_key LIKE '%test123%';`;
    const deleteResult3 = await client.query(deleteQuery3);
    console.log(`✅ Removed ${deleteResult3.rowCount} additional test123 destinations by name_key`);
    
    // Also remove test123 translations
    const deleteTranslationsQuery = `DELETE FROM translations WHERE key LIKE '%test123%';`;
    const translationResult = await client.query(deleteTranslationsQuery);
    console.log(`✅ Removed ${translationResult.rowCount} test123 translation(s)`);
    
    // Verify cleanup
    const verifyQuery = `SELECT COUNT(*) FROM destinations WHERE slug = 'test123' OR name_key LIKE '%test123%';`;
    const verifyResult = await client.query(verifyQuery);
    console.log(`📋 Remaining test123 destinations: ${verifyResult.rows[0].count}`);
    
    console.log('🎉 Test123 destination cleanup complete!');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.end();
  }
}

cleanupAllTest123();