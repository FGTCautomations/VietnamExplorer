import { Pool } from 'pg';
import { createClient } from '@supabase/supabase-js';

// Database connections - migrating from any DATABASE_URL to Supabase
const sourcePool = new Pool({
  connectionString: process.env.DATABASE_URL, // Source database (could be Neon or other)
  ssl: { rejectUnauthorized: false }
});

const supabasePool = new Pool({
  connectionString: process.env.SUPABASE_DATABASE_URL || 'postgresql://postgres:m9hD^SCJ54$JdPNe@db.wakwpailldteitdgxina.supabase.co:5432/postgres',
  ssl: { rejectUnauthorized: false }
});

interface Destination {
  id: number;
  slug: string;
  name_key: string;
  description_key: string;
  image_url: string | null;
  rating: number | null;
  attraction_count: number | null;
  featured: boolean | null;
  created_at: Date | null;
  image_id: number | null;
}

interface Attraction {
  id: number;
  destination_id: number;
  name_key: string;
  description_key: string;
  category: string;
  price: string | null;
  rating: number | null;
  website_url: string | null;
  image_url: string | null;
  created_at: Date | null;
  image_id: number | null;
}

interface Translation {
  id: string;
  lang: string;
  key: string;
  value: string;
  created_at: Date;
  updated_at: Date;
}

export async function migrateToSupabase() {
  console.log('🚀 Starting source database → Supabase migration...');
  
  try {
    // 1. Migrate Destinations
    console.log('📍 Migrating destinations...');
    const destinationsResult = await sourcePool.query('SELECT * FROM destinations ORDER BY id');
    const destinations: Destination[] = destinationsResult.rows;
    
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
          featured = EXCLUDED.featured,
          created_at = EXCLUDED.created_at,
          image_id = EXCLUDED.image_id
      `, [dest.id, dest.slug, dest.name_key, dest.description_key, dest.image_url, dest.rating, dest.attraction_count, dest.featured, dest.created_at, dest.image_id]);
    }
    console.log(`✅ Migrated ${destinations.length} destinations`);

    // 2. Migrate Attractions
    console.log('🏛️ Migrating attractions...');
    const attractionsResult = await sourcePool.query('SELECT * FROM attractions ORDER BY id');
    const attractions: Attraction[] = attractionsResult.rows;
    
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
          image_url = EXCLUDED.image_url,
          created_at = EXCLUDED.created_at,
          image_id = EXCLUDED.image_id
      `, [attraction.id, attraction.destination_id, attraction.name_key, attraction.description_key, attraction.category, attraction.price, attraction.rating, attraction.website_url, attraction.image_url, attraction.created_at, attraction.image_id]);
    }
    console.log(`✅ Migrated ${attractions.length} attractions`);

    // 3. Migrate Translations
    console.log('🗣️ Migrating translations...');
    const translationsResult = await sourcePool.query('SELECT * FROM translations ORDER BY created_at');
    const translations: Translation[] = translationsResult.rows;
    
    for (const translation of translations) {
      await supabasePool.query(`
        INSERT INTO translations (id, lang, key, value, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (id) DO UPDATE SET
          lang = EXCLUDED.lang,
          key = EXCLUDED.key,
          value = EXCLUDED.value,
          created_at = EXCLUDED.created_at,
          updated_at = EXCLUDED.updated_at
      `, [translation.id, translation.lang, translation.key, translation.value, translation.created_at, translation.updated_at]);
    }
    console.log(`✅ Migrated ${translations.length} translations`);

    // 4. Migrate other tables
    console.log('📋 Migrating remaining tables...');
    
    // Transport Options
    const transportResult = await sourcePool.query('SELECT * FROM transport_options ORDER BY id');
    for (const transport of transportResult.rows) {
      await supabasePool.query(`
        INSERT INTO transport_options (id, type, name_key, description_key, price_range, route, duration, created_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (id) DO UPDATE SET
          type = EXCLUDED.type,
          name_key = EXCLUDED.name_key,
          description_key = EXCLUDED.description_key,
          price_range = EXCLUDED.price_range,
          route = EXCLUDED.route,
          duration = EXCLUDED.duration,
          created_at = EXCLUDED.created_at
      `, [transport.id, transport.type, transport.name_key, transport.description_key, transport.price_range, transport.route, transport.duration, transport.created_at]);
    }
    console.log(`✅ Migrated ${transportResult.rows.length} transport options`);

    // App Images
    const imagesResult = await sourcePool.query('SELECT * FROM app_images ORDER BY id');
    for (const image of imagesResult.rows) {
      await supabasePool.query(`
        INSERT INTO app_images (id, category, filename, original_name, alt_text, url, is_active, created_at, title, description, usage_context)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        ON CONFLICT (id) DO UPDATE SET
          category = EXCLUDED.category,
          filename = EXCLUDED.filename,
          original_name = EXCLUDED.original_name,
          alt_text = EXCLUDED.alt_text,
          url = EXCLUDED.url,
          is_active = EXCLUDED.is_active,
          created_at = EXCLUDED.created_at,
          title = EXCLUDED.title,
          description = EXCLUDED.description,
          usage_context = EXCLUDED.usage_context
      `, [image.id, image.category, image.filename, image.original_name, image.alt_text, image.url, image.is_active, image.created_at, image.title, image.description, image.usage_context]);
    }
    console.log(`✅ Migrated ${imagesResult.rows.length} app images`);

    console.log('🎉 Migration completed successfully!');
    console.log('📊 Your data is now exclusively in Supabase database');
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
    throw error;
  } finally {
    await sourcePool.end();
    await supabasePool.end();
  }
}

// Run migration immediately
migrateToSupabase()
  .then(() => {
    console.log('Migration script completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Migration failed:', error);
    process.exit(1);
  });