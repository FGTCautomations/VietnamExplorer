import { createClient } from '@supabase/supabase-js';
import { Pool } from 'pg';

// Supabase client setup
const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTk1NjA2MTUsImV4cCI6MjAzNTEzNjYxNX0.w35Km_7POCz6eaWkH2QfKZMnFhbJ5_x7-kq-THGOxlk';
const supabase = createClient(supabaseUrl, supabaseKey);

// Source database pool (DATABASE_URL - could be Neon or other)
const sourcePool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Supabase PostgreSQL pool (destination)
const supabasePool = new Pool({
  connectionString: 'postgresql://postgres:m9hD^SCJ54$JdPNe@db.wakwpailldteitdgxina.supabase.co:5432/postgres',
  ssl: { rejectUnauthorized: false }
});

export async function seedSupabaseWithVietnamData() {
  console.log('🚀 Starting Neon → Supabase migration...');
  
  try {
    // 1. Create tables in Supabase if they don't exist
    await createSupabaseTables();
    
    // 2. Migrate destinations
    await migrateDestinations();
    
    // 3. Migrate attractions
    await migrateAttractions();
    
    // 4. Migrate translations
    await migrateTranslations();
    
    // 5. Migrate transport options
    await migrateTransportOptions();
    
    console.log('✅ Migration completed successfully!');
    console.log('🎉 Your Vietnam travel data is now exclusively in Supabase!');
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  } finally {
    await sourcePool.end();
    await supabasePool.end();
  }
}

async function createSupabaseTables() {
  console.log('📋 Creating tables in Supabase...');
  
  const createTablesSQL = `
    -- Destinations table
    CREATE TABLE IF NOT EXISTS destinations (
      id INTEGER PRIMARY KEY,
      slug TEXT NOT NULL,
      name_key TEXT NOT NULL,
      description_key TEXT,
      image_url TEXT,
      rating DECIMAL,
      attraction_count INTEGER,
      featured BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT NOW(),
      image_id INTEGER
    );

    -- Attractions table  
    CREATE TABLE IF NOT EXISTS attractions (
      id INTEGER PRIMARY KEY,
      destination_id INTEGER NOT NULL,
      name_key TEXT NOT NULL,
      description_key TEXT,
      category TEXT,
      price TEXT,
      rating DECIMAL,
      website_url TEXT,
      image_url TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      image_id INTEGER,
      FOREIGN KEY (destination_id) REFERENCES destinations(id)
    );

    -- Translations table
    CREATE TABLE IF NOT EXISTS translations (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      lang TEXT NOT NULL,
      key TEXT NOT NULL,
      value TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );

    -- Transport options table
    CREATE TABLE IF NOT EXISTS transport_options (
      id INTEGER PRIMARY KEY,
      type TEXT NOT NULL,
      name_key TEXT NOT NULL,
      description_key TEXT,
      price_range TEXT,
      route TEXT,
      duration TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `;
  
  await supabasePool.query(createTablesSQL);
  console.log('✅ Tables created in Supabase');
}

async function migrateDestinations() {
  console.log('📍 Migrating destinations...');
  
  const { rows: destinations } = await sourcePool.query('SELECT * FROM destinations ORDER BY id');
  
  for (const dest of destinations) {
    await supabasePool.query(`
      INSERT INTO destinations (id, slug, name_key, description_key, image_url, rating, attraction_count, featured, created_at, image_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      ON CONFLICT (id) DO UPDATE SET
        slug = EXCLUDED.slug,
        name_key = EXCLUDED.name_key,
        description_key = EXCLUDED.description_key,
        image_url = EXCLUDED.image_url,
        rating = EXCLUDED.rating,
        attraction_count = EXCLUDED.attraction_count,
        featured = EXCLUDED.featured
    `, [dest.id, dest.slug, dest.name_key, dest.description_key, dest.image_url, dest.rating, dest.attraction_count, dest.featured, dest.created_at, dest.image_id]);
  }
  
  console.log(`✅ Migrated ${destinations.length} destinations`);
}

async function migrateAttractions() {
  console.log('🏛️ Migrating attractions...');
  
  const { rows: attractions } = await sourcePool.query('SELECT * FROM attractions ORDER BY id');
  
  for (const attraction of attractions) {
    await supabasePool.query(`
      INSERT INTO attractions (id, destination_id, name_key, description_key, category, price, rating, website_url, image_url, created_at, image_id)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      ON CONFLICT (id) DO UPDATE SET
        destination_id = EXCLUDED.destination_id,
        name_key = EXCLUDED.name_key,
        description_key = EXCLUDED.description_key,
        category = EXCLUDED.category,
        price = EXCLUDED.price,
        rating = EXCLUDED.rating,
        website_url = EXCLUDED.website_url,
        image_url = EXCLUDED.image_url
    `, [attraction.id, attraction.destination_id, attraction.name_key, attraction.description_key, attraction.category, attraction.price, attraction.rating, attraction.website_url, attraction.image_url, attraction.created_at, attraction.image_id]);
  }
  
  console.log(`✅ Migrated ${attractions.length} attractions`);
}

async function migrateTranslations() {
  console.log('🗣️ Migrating translations...');
  
  const { rows: translations } = await sourcePool.query('SELECT * FROM translations ORDER BY created_at');
  
  for (const translation of translations) {
    await supabasePool.query(`
      INSERT INTO translations (id, lang, key, value, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (id) DO UPDATE SET
        lang = EXCLUDED.lang,
        key = EXCLUDED.key,
        value = EXCLUDED.value,
        updated_at = EXCLUDED.updated_at
    `, [translation.id, translation.lang, translation.key, translation.value, translation.created_at, translation.updated_at]);
  }
  
  console.log(`✅ Migrated ${translations.length} translations`);
}

async function migrateTransportOptions() {
  console.log('🚌 Migrating transport options...');
  
  const { rows: transport } = await sourcePool.query('SELECT * FROM transport_options ORDER BY id');
  
  for (const option of transport) {
    await supabasePool.query(`
      INSERT INTO transport_options (id, type, name_key, description_key, price_range, route, duration, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      ON CONFLICT (id) DO UPDATE SET
        type = EXCLUDED.type,
        name_key = EXCLUDED.name_key,
        description_key = EXCLUDED.description_key,
        price_range = EXCLUDED.price_range,
        route = EXCLUDED.route,
        duration = EXCLUDED.duration
    `, [option.id, option.type, option.name_key, option.description_key, option.price_range, option.route, option.duration, option.created_at]);
  }
  
  console.log(`✅ Migrated ${transport.length} transport options`);
}

// Run seeder if called directly
if (require.main === module) {
  seedSupabaseWithVietnamData()
    .then(() => {
      console.log('Migration completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration failed:', error);
      process.exit(1);
    });
}