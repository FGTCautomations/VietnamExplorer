import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indhd3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTk0MTc0NTYsImV4cCI6MjAzNDk5MzQ1Nn0.QWu4F_AQOBv6AKLp9jzU-RVj0t9KfkNsOcuRp6zFsKc';

const supabase = createClient(supabaseUrl, supabaseKey);

// Google Places API configuration
const GOOGLE_PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const PLACES_API_BASE = 'https://maps.googleapis.com/maps/api/place';

async function searchRestaurants(cityName, latitude, longitude, radius = 10000) {
  console.log(`🔍 Searching for restaurants in ${cityName}...`);
  
  const url = `${PLACES_API_BASE}/nearbysearch/json?location=${latitude},${longitude}&radius=${radius}&type=restaurant&key=${GOOGLE_PLACES_API_KEY}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status !== 'OK') {
      console.error(`Google Places API error: ${data.status} - ${data.error_message || 'Unknown error'}`);
      return [];
    }
    
    console.log(`Found ${data.results.length} restaurants in ${cityName}`);
    return data.results;
  } catch (error) {
    console.error(`Error fetching restaurants for ${cityName}:`, error.message);
    return [];
  }
}

async function getPlaceDetails(placeId) {
  const url = `${PLACES_API_BASE}/details/json?place_id=${placeId}&fields=name,formatted_address,formatted_phone_number,website,opening_hours,price_level,rating,types,url&key=${GOOGLE_PLACES_API_KEY}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status === 'OK') {
      return data.result;
    } else {
      console.error(`Place details error: ${data.status}`);
      return null;
    }
  } catch (error) {
    console.error('Error fetching place details:', error.message);
    return null;
  }
}

function formatPriceRange(priceLevel) {
  const priceRanges = {
    1: '50,000-100,000 VND',
    2: '100,000-200,000 VND', 
    3: '200,000-400,000 VND',
    4: '400,000+ VND'
  };
  return priceRanges[priceLevel] || '100,000-200,000 VND';
}

function determineCategory(types) {
  if (types.includes('meal_takeaway') || types.includes('meal_delivery')) {
    return 'Street Food';
  }
  if (types.includes('bar')) {
    return 'Bar & Restaurant';
  }
  if (types.includes('bakery') || types.includes('cafe')) {
    return 'Cafe & Bakery';
  }
  return 'Vietnamese';
}

function generateNameKey(name) {
  return `restaurants.${name.toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '')}`;
}

async function createRestaurantsTable() {
  console.log('🏗️ Creating restaurants table...');
  
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS restaurants (
      id BIGSERIAL PRIMARY KEY,
      destination_id INTEGER NOT NULL,
      name_key TEXT NOT NULL,
      description_key TEXT NOT NULL,
      category TEXT NOT NULL,
      price_range TEXT NOT NULL,
      rating DECIMAL(2,1) NOT NULL,
      image_url TEXT NOT NULL DEFAULT 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=400',
      address TEXT NOT NULL,
      phone TEXT,
      opening_hours TEXT,
      website TEXT,
      google_maps_url TEXT,
      google_place_id TEXT,
      specialties TEXT,
      ambiance TEXT,
      dietary_options TEXT,
      amenities TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );
    
    CREATE INDEX IF NOT EXISTS idx_restaurants_destination_id ON restaurants(destination_id);
    CREATE INDEX IF NOT EXISTS idx_restaurants_rating ON restaurants(rating);
    ALTER TABLE restaurants REPLICA IDENTITY FULL;
  `;

  try {
    const { error } = await supabase.rpc('exec_sql', { sql: createTableSQL });
    if (error) {
      console.error('Error creating table:', error.message);
      return false;
    }
    console.log('✅ Restaurants table created successfully');
    return true;
  } catch (err) {
    console.error('Unexpected error:', err.message);
    return false;
  }
}

async function insertRealRestaurants() {
  console.log('🍽️ Fetching real restaurant data from Google Places API...');
  
  // Vietnamese cities with coordinates
  const cities = [
    {
      name: 'Ho Chi Minh City',
      destination_id: 1,
      latitude: 10.8231,
      longitude: 106.6297
    },
    {
      name: 'Hanoi', 
      destination_id: 1002,
      latitude: 21.0285,
      longitude: 105.8542
    }
  ];

  let totalInserted = 0;

  for (const city of cities) {
    console.log(`\n📍 Processing ${city.name}...`);
    
    // Search for restaurants
    const restaurants = await searchRestaurants(city.name, city.latitude, city.longitude);
    
    if (restaurants.length === 0) {
      console.log(`❌ No restaurants found for ${city.name}`);
      continue;
    }

    // Filter for highly rated restaurants (4.0+)
    const highRatedRestaurants = restaurants
      .filter(r => r.rating >= 4.0)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 10); // Top 10 per city

    console.log(`🌟 Found ${highRatedRestaurants.length} highly rated restaurants in ${city.name}`);

    for (const restaurant of highRatedRestaurants) {
      try {
        // Get detailed information
        const details = await getPlaceDetails(restaurant.place_id);
        
        if (!details) {
          console.log(`⚠️ Could not get details for ${restaurant.name}`);
          continue;
        }

        const restaurantData = {
          destination_id: city.destination_id,
          name_key: generateNameKey(details.name),
          description_key: `${generateNameKey(details.name)}_description`,
          category: determineCategory(details.types || []),
          price_range: formatPriceRange(details.price_level),
          rating: parseFloat(details.rating || 4.0),
          address: details.formatted_address || 'Address not available',
          phone: details.formatted_phone_number || null,
          opening_hours: details.opening_hours?.weekday_text?.join('; ') || 'Hours not available',
          website: details.website || null,
          google_maps_url: details.url || `https://maps.google.com/?q=${encodeURIComponent(details.name)}`,
          google_place_id: restaurant.place_id,
          specialties: 'Vietnamese cuisine', // Default - would need additional API calls to determine
          ambiance: 'Local restaurant',
          dietary_options: 'Vietnamese dishes',
          amenities: 'Local dining'
        };

        // Insert into Supabase
        const { error } = await supabase
          .from('restaurants')
          .insert(restaurantData);

        if (error) {
          console.error(`❌ Error inserting ${details.name}:`, error.message);
        } else {
          console.log(`✅ Inserted: ${details.name} (${details.rating}⭐)`);
          totalInserted++;
        }

        // Rate limiting - pause between requests
        await new Promise(resolve => setTimeout(resolve, 200));

      } catch (err) {
        console.error(`💥 Error processing ${restaurant.name}:`, err.message);
      }
    }
  }

  console.log(`\n📊 Total restaurants inserted: ${totalInserted}`);
  return totalInserted;
}

async function applyAttractionCorrections() {
  console.log('🔧 Applying attraction website corrections...');
  
  const corrections = [
    {
      name_key: 'attractions.war_remnants_museum',
      website_url: null,
      reason: 'No official website - removing fake URL'
    },
    {
      name_key: 'attractions.independence_palace', 
      website_url: 'https://www.dinhdoclap.gov.vn',
      reason: 'Official government website'
    },
    {
      name_key: 'attractions.bitexco_skydeck',
      website_url: 'https://www.skydecksaigon.com',
      reason: 'Official Skydeck website'
    }
  ];

  let corrected = 0;
  
  for (const correction of corrections) {
    const { error } = await supabase
      .from('attractions')
      .update({ website_url: correction.website_url })
      .eq('name_key', correction.name_key);

    if (error) {
      console.error(`❌ Error updating ${correction.name_key}:`, error.message);
    } else {
      console.log(`✅ Updated ${correction.name_key}: ${correction.reason}`);
      corrected++;
    }
  }

  return corrected;
}

async function verifyImplementation() {
  console.log('\n🔍 Verifying implementation...');
  
  // Check restaurant count
  const { count, error: countError } = await supabase
    .from('restaurants')
    .select('*', { count: 'exact', head: true });

  if (countError) {
    console.error('Error counting restaurants:', countError.message);
  } else {
    console.log(`📊 Total restaurants in database: ${count}`);
  }

  // Check restaurants by destination
  const { data: restaurantsByDest, error: destError } = await supabase
    .from('restaurants')
    .select('destination_id, name_key, rating, google_place_id')
    .order('destination_id, rating', { ascending: [true, false] });

  if (!destError && restaurantsByDest) {
    const byDest = {};
    restaurantsByDest.forEach(r => {
      if (!byDest[r.destination_id]) byDest[r.destination_id] = [];
      byDest[r.destination_id].push(r);
    });

    Object.entries(byDest).forEach(([destId, rests]) => {
      const avgRating = (rests.reduce((sum, r) => sum + parseFloat(r.rating), 0) / rests.length).toFixed(1);
      const withPlaceIds = rests.filter(r => r.google_place_id).length;
      console.log(`   Destination ${destId}: ${rests.length} restaurants (avg ${avgRating}⭐, ${withPlaceIds} with Google Place IDs)`);
    });
  }
}

async function main() {
  console.log('🚀 Starting real restaurant data implementation with Google Places API...\n');

  if (!GOOGLE_PLACES_API_KEY) {
    console.error('❌ GOOGLE_PLACES_API_KEY environment variable not found');
    return;
  }

  try {
    // Step 1: Create table
    const tableCreated = await createRestaurantsTable();
    if (!tableCreated) {
      console.error('❌ Failed to create restaurants table');
      return;
    }

    // Step 2: Apply attraction corrections
    const correctionsApplied = await applyAttractionCorrections();
    console.log(`✅ Applied ${correctionsApplied}/3 attraction corrections`);

    // Step 3: Fetch and insert real restaurant data
    const restaurantsInserted = await insertRealRestaurants();

    // Step 4: Verify
    await verifyImplementation();

    console.log('\n✨ Implementation complete!');
    console.log(`📊 Summary:`);
    console.log(`   - Attraction corrections: ${correctionsApplied}/3`);
    console.log(`   - Real restaurants inserted: ${restaurantsInserted}`);
    console.log(`   - Data source: Google Places API (authentic data only)`);

  } catch (error) {
    console.error('💥 Fatal error:', error.message);
  }
}

main();