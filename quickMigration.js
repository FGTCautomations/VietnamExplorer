const { Pool } = require('pg');

// Source database (DATABASE_URL)
const sourcePool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Destination database (Supabase)
const supabasePool = new Pool({
  connectionString: process.env.SUPABASE_DATABASE_URL || 'postgresql://postgres:m9hD^SCJ54$JdPNe@db.wakwpailldteitdgxina.supabase.co:5432/postgres',
  ssl: { rejectUnauthorized: false }
});

async function quickMigration() {
  try {
    console.log('🚀 Starting quick database migration...');
    
    // Get source client
    const sourceClient = await sourcePool.connect();
    const supabaseClient = await supabasePool.connect();
    
    // 1. Migrate users
    console.log('📍 Migrating users...');
    const users = await sourceClient.query('SELECT * FROM users');
    console.log(`Found ${users.rows.length} users to migrate`);
    
    for (const user of users.rows) {
      await supabaseClient.query(`
        INSERT INTO users (id, email, "hasPaidAccess", "isAdmin", "loginCode", "loginCodeExpiry", "createdAt", "updatedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (id) DO UPDATE SET
          email = EXCLUDED.email,
          "hasPaidAccess" = EXCLUDED."hasPaidAccess",
          "isAdmin" = EXCLUDED."isAdmin",
          "loginCode" = EXCLUDED."loginCode",
          "loginCodeExpiry" = EXCLUDED."loginCodeExpiry",
          "updatedAt" = EXCLUDED."updatedAt"
      `, [user.id, user.email, user.hasPaidAccess, user.isAdmin, user.loginCode, user.loginCodeExpiry, user.createdAt, user.updatedAt]);
    }
    
    // 2. Migrate saved items
    console.log('📍 Migrating saved items...');
    const savedItems = await sourceClient.query('SELECT * FROM saved_items');
    console.log(`Found ${savedItems.rows.length} saved items to migrate`);
    
    for (const item of savedItems.rows) {
      await supabaseClient.query(`
        INSERT INTO saved_items (id, "userId", "itemType", "itemId", "itemName", "itemImage", "createdAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (id) DO UPDATE SET
          "userId" = EXCLUDED."userId",
          "itemType" = EXCLUDED."itemType",
          "itemId" = EXCLUDED."itemId",
          "itemName" = EXCLUDED."itemName",
          "itemImage" = EXCLUDED."itemImage",
          "createdAt" = EXCLUDED."createdAt"
      `, [item.id, item.userId, item.itemType, item.itemId, item.itemName, item.itemImage, item.createdAt]);
    }
    
    // 3. Migrate travel periods
    console.log('📍 Migrating travel periods...');
    const travelPeriods = await sourceClient.query('SELECT * FROM user_travel_periods');
    console.log(`Found ${travelPeriods.rows.length} travel periods to migrate`);
    
    for (const period of travelPeriods.rows) {
      await supabaseClient.query(`
        INSERT INTO user_travel_periods (id, "userId", "startDate", "endDate", "createdAt")
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (id) DO UPDATE SET
          "userId" = EXCLUDED."userId",
          "startDate" = EXCLUDED."startDate",
          "endDate" = EXCLUDED."endDate",
          "createdAt" = EXCLUDED."createdAt"
      `, [period.id, period.userId, period.startDate, period.endDate, period.createdAt]);
    }
    
    // 4. Migrate itinerary entries
    console.log('📍 Migrating itinerary entries...');
    const itineraryEntries = await sourceClient.query('SELECT * FROM itinerary_entries');
    console.log(`Found ${itineraryEntries.rows.length} itinerary entries to migrate`);
    
    for (const entry of itineraryEntries.rows) {
      await supabaseClient.query(`
        INSERT INTO itinerary_entries (id, "userId", title, description, date, "createdAt")
        VALUES ($1, $2, $3, $4, $5, $6)
        ON CONFLICT (id) DO UPDATE SET
          "userId" = EXCLUDED."userId",
          title = EXCLUDED.title,
          description = EXCLUDED.description,
          date = EXCLUDED.date,
          "createdAt" = EXCLUDED."createdAt"
      `, [entry.id, entry.userId, entry.title, entry.description, entry.date, entry.createdAt]);
    }
    
    // 5. Migrate user photos
    console.log('📍 Migrating user photos...');
    const userPhotos = await sourceClient.query('SELECT * FROM user_photos');
    console.log(`Found ${userPhotos.rows.length} user photos to migrate`);
    
    for (const photo of userPhotos.rows) {
      await supabaseClient.query(`
        INSERT INTO user_photos (id, "userId", filename, "originalName", "mimeType", size, "uploadedAt")
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (id) DO UPDATE SET
          "userId" = EXCLUDED."userId",
          filename = EXCLUDED.filename,
          "originalName" = EXCLUDED."originalName",
          "mimeType" = EXCLUDED."mimeType",
          size = EXCLUDED.size,
          "uploadedAt" = EXCLUDED."uploadedAt"
      `, [photo.id, photo.userId, photo.filename, photo.originalName, photo.mimeType, photo.size, photo.uploadedAt]);
    }
    
    sourceClient.release();
    supabaseClient.release();
    
    console.log('✅ Migration completed successfully!');
    console.log(`✓ Migrated ${users.rows.length} users`);
    console.log(`✓ Migrated ${savedItems.rows.length} saved items`);
    console.log(`✓ Migrated ${travelPeriods.rows.length} travel periods`);
    console.log(`✓ Migrated ${itineraryEntries.rows.length} itinerary entries`);
    console.log(`✓ Migrated ${userPhotos.rows.length} user photos`);
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    await sourcePool.end();
    await supabasePool.end();
  }
}

quickMigration();