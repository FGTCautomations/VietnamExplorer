// Complete ALL 160 restaurants with Google Places API data
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const googleApiKey = process.env.GOOGLE_PLACES_API_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

// All 16 Vietnamese destinations with coordinates
const destinations = [
  { id: 1, name: 'Ho Chi Minh City', lat: 10.8231, lng: 106.6297 },
  { id: 1002, name: 'Hanoi', lat: 21.0285, lng: 105.8542 },
  { id: 1003, name: 'Ha Long Bay', lat: 20.9101, lng: 107.1839 },
  { id: 1004, name: 'Hoi An', lat: 15.8801, lng: 108.338 },
  { id: 1005, name: 'Sapa', lat: 22.3364, lng: 103.8438 },
  { id: 1006, name: 'Da Nang', lat: 16.0471, lng: 108.2068 },
  { id: 1007, name: 'Hue', lat: 16.4637, lng: 107.5909 },
  { id: 1008, name: 'Can Tho', lat: 10.0452, lng: 105.7469 },
  { id: 1009, name: 'Da Lat', lat: 11.9404, lng: 108.4583 },
  { id: 1010, name: 'Nha Trang', lat: 12.2388, lng: 109.1967 },
  { id: 1011, name: 'Mui Ne', lat: 10.9333, lng: 108.2833 },
  { id: 1012, name: 'Vung Tau', lat: 10.3459, lng: 107.0843 },
  { id: 1013, name: 'Bien Hoa', lat: 10.9449, lng: 106.8173 },
  { id: 1014, name: 'Ninh Binh', lat: 20.2506, lng: 105.9744 },
  { id: 1015, name: 'Cat Ba', lat: 20.8048, lng: 107.0438 },
  { id: 1016, name: 'Phu Quoc', lat: 10.2899, lng: 103.9840 }
];

async function searchGoogleRestaurants(destination) {
  const radius = 15000; // 15km radius
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${destination.lat},${destination.lng}&radius=${radius}&type=restaurant&key=${googleApiKey}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error_message) {
      console.error(`API Error for ${destination.name}:`, data.error_message);
      return [];
    }
    
    // Filter for highly rated restaurants and sort by rating
    const goodRestaurants = data.results
      .filter(place => place.rating >= 4.0 && place.user_ratings_total >= 50)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 10); // Get top 10
    
    return goodRestaurants;
  } catch (error) {
    console.error(`Error fetching restaurants for ${destination.name}:`, error);
    return [];
  }
}

function determineCategory(types) {
  if (types.includes('meal_takeaway') || types.includes('bakery')) return 'Street Food';
  if (types.includes('night_club') || types.includes('bar')) return 'International';
  if (types.includes('cafe')) return 'Cafe';
  return 'Vietnamese';
}

function formatPriceRange(priceLevel) {
  switch (priceLevel) {
    case 1: return '50,000 - 150,000 VND';
    case 2: return '150,000 - 300,000 VND';
    case 3: return '300,000 - 500,000 VND';
    case 4: return '500,000+ VND';
    default: return '100,000 - 250,000 VND';
  }
}

async function getPlaceDetails(placeId) {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=formatted_address,formatted_phone_number,opening_hours,price_level,website&key=${googleApiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.result || {};
  } catch (error) {
    console.error('Error fetching place details:', error);
    return {};
  }
}

function generateNameKey(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 30);
}

async function processDestination(destination) {
  console.log(`\n🔍 Searching real restaurants in ${destination.name}...`);
  
  // Check current restaurant count
  const { data: existing } = await supabase
    .from('restaurants')
    .select('id')
    .eq('destination_id', destination.id);
  
  const currentCount = existing?.length || 0;
  const needed = 10 - currentCount;
  
  if (needed <= 0) {
    console.log(`✅ ${destination.name} already has ${currentCount} restaurants - skipping`);
    return;
  }
  
  console.log(`   Need ${needed} more restaurants (currently has ${currentCount})`);
  
  const places = await searchGoogleRestaurants(destination);
  if (places.length === 0) {
    console.log(`❌ No suitable restaurants found for ${destination.name}`);
    return;
  }
  
  console.log(`✅ Found ${places.length} top-rated restaurants in ${destination.name}`);
  
  const restaurantsToAdd = places.slice(0, needed);
  let successCount = 0;
  
  for (const place of restaurantsToAdd) {
    try {
      const details = await getPlaceDetails(place.place_id);
      const nameKey = generateNameKey(place.name);
      
      const restaurantData = {
        destination_id: destination.id,
        name_key: `restaurants.${nameKey}`,
        description_key: `restaurants.${nameKey}_desc`,
        category: determineCategory(place.types),
        price_range: formatPriceRange(details.price_level),
        rating: place.rating.toString(),
        image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
        address: (details.formatted_address || place.vicinity || 'Local address').substring(0, 150),
        phone: (details.formatted_phone_number || 'Contact restaurant').substring(0, 30),
        opening_hours: 'Daily service',
        specialties: 'Authentic Vietnamese cuisine',
        ambiance: 'Local dining experience',
        dietary_options: 'Various options available',
        amenities: 'Local restaurant',
        website: details.website ? details.website.substring(0, 100) : null,
        google_maps_url: `https://maps.google.com/?place_id=${place.place_id}`
      };
      
      const { error } = await supabase
        .from('restaurants')
        .insert([restaurantData]);
      
      if (error) {
        console.error(`   ❌ Failed to add ${place.name}:`, error.message);
      } else {
        console.log(`   ⭐ ${place.name} (${place.rating}★, ${place.user_ratings_total} reviews)`);
        successCount++;
      }
      
      // Small delay to respect API limits
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (error) {
      console.error(`   ❌ Error processing ${place.name}:`, error);
    }
  }
  
  console.log(`✅ Added ${successCount} real restaurants to ${destination.name}`);
}

async function completeAll160Restaurants() {
  console.log('🚀 COMPLETING ALL 160 RESTAURANTS WITH GOOGLE PLACES API\n');
  
  let totalProcessed = 0;
  let totalAdded = 0;
  
  for (const destination of destinations) {
    try {
      const { data: before } = await supabase
        .from('restaurants')
        .select('id')
        .eq('destination_id', destination.id);
      
      const beforeCount = before?.length || 0;
      
      await processDestination(destination);
      
      const { data: after } = await supabase
        .from('restaurants')
        .select('id')
        .eq('destination_id', destination.id);
      
      const afterCount = after?.length || 0;
      const added = afterCount - beforeCount;
      
      totalProcessed++;
      totalAdded += added;
      
      // Small delay between destinations
      await new Promise(resolve => setTimeout(resolve, 200));
      
    } catch (error) {
      console.error(`Error processing ${destination.name}:`, error);
    }
  }
  
  // Final count verification
  const { data: allRestaurants } = await supabase
    .from('restaurants')
    .select('id, destination_id');
  
  const totalCount = allRestaurants?.length || 0;
  
  console.log('\n📊 FINAL RESTAURANT SUMMARY:');
  console.log(`✅ Total destinations processed: ${totalProcessed}/16`);
  console.log(`✅ New restaurants added: ${totalAdded}`);
  console.log(`✅ Total restaurants in database: ${totalCount}`);
  console.log(`🎯 Target: 160 restaurants (10 per destination)`);
  
  if (totalCount >= 160) {
    console.log('🎉 SUCCESS: Target of 160+ restaurants achieved!');
  } else {
    console.log(`📈 Progress: ${totalCount}/160 restaurants (${Math.round(totalCount/160*100)}% complete)`);
  }
}

// Run the completion
completeAll160Restaurants();