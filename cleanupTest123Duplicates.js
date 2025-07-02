import pg from 'pg';

const { Client } = pg;

async function cleanupTest123Duplicates() {
  const client = new Client({
    connectionString: process.env.SUPABASE_DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });
  
  try {
    await client.connect();
    console.log('✅ Connected to Supabase database');
    
    // Get all test123 destinations with their details
    const findQuery = `
      SELECT id, slug, name_key, created_at, image_id 
      FROM destinations 
      WHERE slug = 'test123' OR name_key LIKE '%test123%'
      ORDER BY id;
    `;
    const findResult = await client.query(findQuery);
    
    console.log(`📋 Found ${findResult.rows.length} test123 destinations:`);
    findResult.rows.forEach((row, index) => {
      console.log(`  ${index + 1}. ID: ${row.id}, Slug: ${row.slug}, Name: ${row.name_key}, Created: ${row.created_at}`);
    });
    
    if (findResult.rows.length === 0) {
      console.log('✅ No test123 destinations found');
      return;
    }
    
    // Delete all test123 destinations with a comprehensive approach
    const deleteQuery = `
      DELETE FROM destinations 
      WHERE slug = 'test123' 
         OR name_key LIKE '%test123%' 
         OR id = 2000;
    `;
    const deleteResult = await client.query(deleteQuery);
    console.log(`✅ Deleted ${deleteResult.rowCount} test123 destinations`);
    
    // Also clean up any test123 translations
    const deleteTranslationsQuery = `
      DELETE FROM translations 
      WHERE key LIKE '%test123%';
    `;
    const translationResult = await client.query(deleteTranslationsQuery);
    console.log(`✅ Deleted ${translationResult.rowCount} test123 translations`);
    
    // Final verification
    const verifyQuery = `
      SELECT COUNT(*) as count 
      FROM destinations 
      WHERE slug = 'test123' OR name_key LIKE '%test123%';
    `;
    const verifyResult = await client.query(verifyQuery);
    console.log(`📋 Remaining test123 destinations: ${verifyResult.rows[0].count}`);
    
    if (verifyResult.rows[0].count === '0') {
      console.log('🎉 All test123 destinations successfully removed!');
    } else {
      console.log('⚠️ Some test123 destinations may still exist');
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.end();
  }
}

cleanupTest123Duplicates();