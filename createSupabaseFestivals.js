import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';

// Use service role key for admin operations
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indhd3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcxOTM2MTMwNSwiZXhwIjoyMDM0OTM3MzA1fQ.wZlEi4t1dJJZSomULFwVKjd3T9X-JdSwFgIajMB8ZUw';

const supabase = createClient(supabaseUrl, supabaseKey);

async function createFestivalsTable() {
  console.log('Creating festivals table in Supabase...');
  
  // Create the festivals table
  const { data, error } = await supabase.rpc('create_festivals_table');
  
  if (error) {
    console.log('Creating table via SQL...');
    // Try direct SQL approach
    const { error: sqlError } = await supabase
      .from('festivals')
      .select('id')
      .limit(1);
    
    if (sqlError && sqlError.code === 'PGRST116') {
      console.log('Table does not exist, need to create it manually in Supabase dashboard');
      console.log('Please run this SQL in your Supabase SQL editor:');
      console.log(`
CREATE TABLE festivals (
    id SERIAL PRIMARY KEY,
    destination_id INTEGER,
    name_key TEXT NOT NULL,
    description_key TEXT,
    start_month INTEGER,
    end_month INTEGER,
    start_day INTEGER,
    end_day INTEGER,
    location TEXT,
    ticket_price TEXT,
    duration TEXT,
    cultural_importance TEXT,
    activities TEXT,
    visitor_tips TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
      `);
      return;
    }
  }
  
  console.log('Festivals table ready, inserting authentic Vietnamese festival data...');
  
  const festivals = [
    // Ho Chi Minh City festivals (destination_id = 1)
    {
      destination_id: 1,
      name_key: 'Tet Nguyen Dan',
      description_key: 'Vietnamese Lunar New Year - the most important celebration bringing families together',
      start_month: 1,
      end_month: 2,
      start_day: 29,
      end_day: 2,
      location: 'Nationwide',
      ticket_price: 'Free',
      duration: '7 days',
      cultural_importance: 'National holiday celebrating new beginnings, family reunion, and Vietnamese heritage',
      activities: 'Dragon dances, fireworks, temple visits, family gatherings, traditional foods',
      visitor_tips: 'Book accommodations early, expect closures, participate in temple visits',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1,
      name_key: 'Hung Kings Temple Festival',
      description_key: 'National festival honoring the legendary founders of Vietnam',
      start_month: 4,
      end_month: 4,
      start_day: 10,
      end_day: 10,
      location: 'Hung Kings Temple, Phu Tho Province',
      ticket_price: 'Free',
      duration: '1 day',
      cultural_importance: 'Celebrates Vietnamese national identity and ancient origins',
      activities: 'Temple ceremonies, traditional performances, historical reenactments',
      visitor_tips: 'Public holiday, visit temples, learn about Vietnamese origins',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1,
      name_key: 'Mid-Autumn Festival',
      description_key: 'Traditional children festival celebrating harvest moon and family unity',
      start_month: 9,
      end_month: 9,
      start_day: 15,
      end_day: 15,
      location: 'Nationwide, especially parks and public spaces',
      ticket_price: 'Free',
      duration: '1 day',
      cultural_importance: 'Ancient festival celebrating children, harvest, and family bonds',
      activities: 'Lantern displays, mooncake sharing, cultural performances, children parades',
      visitor_tips: 'Join lantern parades, try mooncakes, enjoy family activities',
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1,
      name_key: 'Saigon Food Festival',
      description_key: 'Annual culinary celebration showcasing Vietnamese cuisine',
      start_month: 4,
      end_month: 4,
      start_day: 15,
      end_day: 20,
      location: 'Le Van Tam Park, District 1',
      ticket_price: '50,000 VND',
      duration: '5 days',
      cultural_importance: 'Promotes Vietnamese culinary heritage and local food culture',
      activities: 'Cooking demonstrations, food stalls, cultural shows, chef competitions',
      visitor_tips: 'Come hungry, try diverse regional specialties from across Vietnam',
      image_url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1,
      name_key: 'Vesak Day',
      description_key: 'Buddhist festival celebrating Buddha birth, enlightenment and death',
      start_month: 5,
      end_month: 5,
      start_day: 15,
      end_day: 15,
      location: 'Jade Emperor Pagoda, temples citywide',
      ticket_price: 'Free',
      duration: '1 day',
      cultural_importance: 'Most sacred Buddhist holiday in Vietnam',
      activities: 'Temple visits, meditation, lantern releases, vegetarian meals',
      visitor_tips: 'Dress modestly, participate respectfully in temple ceremonies',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    
    // Hanoi festivals (destination_id = 1002)
    {
      destination_id: 1002,
      name_key: 'Tet Nguyen Dan',
      description_key: 'Vietnamese Lunar New Year - the most important celebration bringing families together',
      start_month: 1,
      end_month: 2,
      start_day: 29,
      end_day: 2,
      location: 'Nationwide',
      ticket_price: 'Free',
      duration: '7 days',
      cultural_importance: 'National holiday celebrating new beginnings, family reunion, and Vietnamese heritage',
      activities: 'Dragon dances, fireworks, temple visits, family gatherings, traditional foods',
      visitor_tips: 'Book accommodations early, expect closures, participate in temple visits',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1002,
      name_key: 'Hung Kings Temple Festival',
      description_key: 'National festival honoring the legendary founders of Vietnam',
      start_month: 4,
      end_month: 4,
      start_day: 10,
      end_day: 10,
      location: 'Hung Kings Temple, Phu Tho Province',
      ticket_price: 'Free',
      duration: '1 day',
      cultural_importance: 'Celebrates Vietnamese national identity and ancient origins',
      activities: 'Temple ceremonies, traditional performances, historical reenactments',
      visitor_tips: 'Public holiday, visit temples, learn about Vietnamese origins',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1002,
      name_key: 'Mid-Autumn Festival',
      description_key: 'Traditional children festival celebrating harvest moon and family unity',
      start_month: 9,
      end_month: 9,
      start_day: 15,
      end_day: 15,
      location: 'Nationwide, especially parks and public spaces',
      ticket_price: 'Free',
      duration: '1 day',
      cultural_importance: 'Ancient festival celebrating children, harvest, and family bonds',
      activities: 'Lantern displays, mooncake sharing, cultural performances, children parades',
      visitor_tips: 'Join lantern parades, try mooncakes, enjoy family activities',
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1002,
      name_key: 'Hanoi Autumn Festival',
      description_key: 'Celebration of Hanoi beautiful autumn season with cultural performances',
      start_month: 10,
      end_month: 10,
      start_day: 1,
      end_day: 7,
      location: 'Old Quarter, Hoan Kiem Lake area',
      ticket_price: 'Free-200,000 VND',
      duration: '7 days',
      cultural_importance: 'Showcases Hanoi seasonal beauty and cultural heritage',
      activities: 'Cultural performances, art exhibitions, traditional crafts, lake activities',
      visitor_tips: 'Perfect weather for walking, enjoy street performances, visit lakes',
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1002,
      name_key: 'Temple of Literature Festival',
      description_key: 'Traditional ceremony honoring Confucius and celebrating education',
      start_month: 2,
      end_month: 2,
      start_day: 10,
      end_day: 15,
      location: 'Temple of Literature, Hanoi',
      ticket_price: '30,000 VND',
      duration: '6 days',
      cultural_importance: 'Celebrates Vietnamese commitment to education and learning',
      activities: 'Traditional ceremonies, calligraphy demonstrations, scholarly competitions',
      visitor_tips: 'Learn about Vietnamese education history, attend traditional ceremonies',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1002,
      name_key: 'Dong Da Hill Festival',
      description_key: 'Commemorates Emperor Quang Trung victory over Chinese invaders',
      start_month: 2,
      end_month: 2,
      start_day: 14,
      end_day: 14,
      location: 'Dong Da District, Hanoi',
      ticket_price: 'Free',
      duration: '1 day',
      cultural_importance: 'Important historical commemoration of Vietnamese independence spirit',
      activities: 'Memorial ceremonies, historical reenactments, traditional music',
      visitor_tips: 'Early morning for ceremonies, bring incense for offerings',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1002,
      name_key: 'Perfume Pagoda Festival',
      description_key: 'Spring pilgrimage to sacred Buddhist sites in the mountains',
      start_month: 2,
      end_month: 4,
      start_day: 1,
      end_day: 30,
      location: 'Perfume Pagoda, Hanoi',
      ticket_price: '100,000 VND',
      duration: '60 days',
      cultural_importance: 'Most important Buddhist pilgrimage in Vietnam',
      activities: 'Mountain hiking, pagoda visits, boat rides, prayers',
      visitor_tips: 'Wear comfortable shoes, bring water, expect crowds',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    
    // Ha Long Bay festivals (destination_id = 1006)
    {
      destination_id: 1006,
      name_key: 'Tet Nguyen Dan',
      description_key: 'Vietnamese Lunar New Year - the most important celebration bringing families together',
      start_month: 1,
      end_month: 2,
      start_day: 29,
      end_day: 2,
      location: 'Nationwide',
      ticket_price: 'Free',
      duration: '7 days',
      cultural_importance: 'National holiday celebrating new beginnings, family reunion, and Vietnamese heritage',
      activities: 'Dragon dances, fireworks, temple visits, family gatherings, traditional foods',
      visitor_tips: 'Book accommodations early, expect closures, participate in temple visits',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1006,
      name_key: 'Ha Long Bay Tourism Festival',
      description_key: 'Annual celebration promoting Ha Long Bay natural beauty and heritage',
      start_month: 4,
      end_month: 4,
      start_day: 28,
      end_day: 30,
      location: 'Ha Long Bay, Quang Ninh Province',
      ticket_price: 'Free-500,000 VND',
      duration: '3 days',
      cultural_importance: 'Promotes sustainable tourism and UNESCO World Heritage protection',
      activities: 'Boat parades, cultural shows, seafood festivals, kayaking competitions',
      visitor_tips: 'Book boat tours early, try local seafood, bring camera for stunning views',
      image_url: 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80'
    },
    {
      destination_id: 1006,
      name_key: 'Mid-Autumn Festival',
      description_key: 'Traditional children festival celebrating harvest moon and family unity',
      start_month: 9,
      end_month: 9,
      start_day: 15,
      end_day: 15,
      location: 'Nationwide, especially parks and public spaces',
      ticket_price: 'Free',
      duration: '1 day',
      cultural_importance: 'Ancient festival celebrating children, harvest, and family bonds',
      activities: 'Lantern displays, mooncake sharing, cultural performances, children parades',
      visitor_tips: 'Join lantern parades, try mooncakes, enjoy family activities',
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    }
  ];

  // Insert festivals in batches
  const batchSize = 5;
  for (let i = 0; i < festivals.length; i += batchSize) {
    const batch = festivals.slice(i, i + batchSize);
    const { data, error } = await supabase
      .from('festivals')
      .insert(batch);
    
    if (error) {
      console.error(`Error inserting batch ${i/batchSize + 1}:`, error);
    } else {
      console.log(`Successfully inserted batch ${i/batchSize + 1} with ${batch.length} festivals`);
    }
  }
  
  console.log('Festival creation complete!');
  
  // Verify the data
  const { data: allFestivals, error: fetchError } = await supabase
    .from('festivals')
    .select('id, name_key, destination_id');
  
  if (fetchError) {
    console.error('Error fetching festivals:', fetchError);
  } else {
    console.log(`Total festivals in database: ${allFestivals.length}`);
    console.log('Sample festivals:', allFestivals.slice(0, 3));
  }
}

createFestivalsTable().catch(console.error);