import { supabase } from './supabaseClient';

async function createCoreTablesWithSupabase() {
  console.log('🔧 Creating core content tables in Supabase...');
  
  try {
    // Create destinations table via SQL
    const { error: destError } = await supabase.rpc('execute_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS destinations (
          id SERIAL PRIMARY KEY,
          slug VARCHAR(255) UNIQUE NOT NULL,
          name_key VARCHAR(255) NOT NULL,
          description_key TEXT,
          image_url TEXT,
          rating DECIMAL(3,2),
          attraction_count INTEGER DEFAULT 0,
          featured BOOLEAN DEFAULT false,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          image_id INTEGER
        );
      `
    });
    
    if (destError) {
      console.error('❌ Error creating destinations table:', destError);
    } else {
      console.log('✅ Destinations table created');
    }

    // Create attractions table  
    const { error: attrError } = await supabase.rpc('execute_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS attractions (
          id SERIAL PRIMARY KEY,
          destination_id INTEGER REFERENCES destinations(id),
          name_key VARCHAR(255) NOT NULL,
          description_key TEXT,
          category VARCHAR(100),
          price VARCHAR(100),
          rating DECIMAL(3,2),
          website_url TEXT,
          image_url TEXT,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          image_id INTEGER
        );
      `
    });
    
    if (attrError) {
      console.error('❌ Error creating attractions table:', attrError);
    } else {
      console.log('✅ Attractions table created');
    }

    // Insert sample data
    const { error: insertDestError } = await supabase
      .from('destinations')
      .upsert([
        {
          id: 1,
          slug: 'ho-chi-minh-city',
          name_key: 'Ho Chi Minh City',
          description_key: 'Vietnam\'s largest city and economic hub',
          featured: true,
          rating: 4.5,
          attraction_count: 6
        },
        {
          id: 1002,
          slug: 'hanoi',
          name_key: 'Hanoi',
          description_key: 'The capital city of Vietnam',
          featured: true,
          rating: 4.4,
          attraction_count: 6
        },
        {
          id: 1003,
          slug: 'ha-long-bay',
          name_key: 'Ha Long Bay',
          description_key: 'UNESCO World Heritage site famous for limestone karsts',
          featured: true,
          rating: 4.6,
          attraction_count: 5
        }
      ], {
        onConflict: 'id'
      });

    if (insertDestError) {
      console.error('❌ Error inserting destinations:', insertDestError);
    } else {
      console.log('✅ Sample destinations inserted');
    }

    // Insert sample attractions
    const { error: insertAttrError } = await supabase
      .from('attractions')
      .upsert([
        {
          id: 1,
          destination_id: 1,
          name_key: 'War Remnants Museum',
          description_key: 'Museum showcasing the Vietnam War',
          category: 'Museum',
          price: 'Free',
          rating: 4.3
        },
        {
          id: 2,
          destination_id: 1,
          name_key: 'Ben Thanh Market',
          description_key: 'Famous central market',
          category: 'Market',
          price: 'Free entry',
          rating: 4.1
        },
        {
          id: 3,
          destination_id: 1002,
          name_key: 'Temple of Literature',
          description_key: 'Vietnam\'s first university',
          category: 'Temple',
          price: '30,000 VND',
          rating: 4.4
        }
      ], {
        onConflict: 'id'
      });

    if (insertAttrError) {
      console.error('❌ Error inserting attractions:', insertAttrError);
    } else {
      console.log('✅ Sample attractions inserted');
    }

    console.log('🎉 Core tables creation completed!');
    return true;
    
  } catch (error) {
    console.error('💥 Failed to create core tables:', error);
    return false;
  }
}

// Run if called directly
if (require.main === module) {
  createCoreTablesWithSupabase()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

export { createCoreTablesWithSupabase };