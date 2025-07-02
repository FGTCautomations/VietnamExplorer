import pg from 'pg';

const { Pool } = pg;

// Use the existing database connection approach
const connectionString = process.env.SUPABASE_DATABASE_URL;

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

async function addFoodTabTranslations() {
  console.log('Adding tabs.food translations to Supabase...');
  
  const translations = [
    { key: 'tabs.food', language: 'en', value: 'Food' },
    { key: 'tabs.food', language: 'vi', value: 'Ẩm thực' },
    { key: 'tabs.food', language: 'zh', value: '美食' },
    { key: 'tabs.food', language: 'es', value: 'Comida' },
    { key: 'tabs.food', language: 'fr', value: 'Cuisine' }
  ];

  try {
    const client = await pool.connect();
    
    for (const translation of translations) {
      const result = await client.query(
        `INSERT INTO translations (key, language, value, created_at, updated_at) 
         VALUES ($1, $2, $3, NOW(), NOW()) 
         ON CONFLICT (key, language) 
         DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
        [translation.key, translation.language, translation.value]
      );
      
      console.log(`✓ Added tabs.food translation for ${translation.language}: ${translation.value}`);
    }
    
    client.release();
    console.log('✓ Successfully added all tabs.food translations');
  } catch (err) {
    console.error('Error adding translations:', err);
  } finally {
    await pool.end();
  }
}

addFoodTabTranslations().catch(console.error);