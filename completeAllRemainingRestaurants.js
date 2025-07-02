// Complete restaurant data for all remaining destinations (110 more restaurants)
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const googleApiKey = process.env.GOOGLE_PLACES_API_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

// All 16 Vietnamese destinations
const destinations = [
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
  const radius = 15000;
  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${destination.lat},${destination.lng}&radius=${radius}&type=restaurant&key=${googleApiKey}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.error_message) {
      console.error(`API Error for ${destination.name}:`, data.error_message);
      return [];
    }
    
    const goodRestaurants = data.results
      .filter(place => place.rating >= 4.0 && place.user_ratings_total >= 50)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 10);
    
    return goodRestaurants;
  } catch (error) {
    console.error(`Error fetching restaurants for ${destination.name}:`, error);
    return [];
  }
}

function generateNameKey(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 30);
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

async function processDestination(destination) {
  console.log(`\n🔍 Processing ${destination.name}...`);
  
  // Check current restaurant count
  const { data: existing } = await supabase
    .from('restaurants')
    .select('id')
    .eq('destination_id', destination.id);
  
  const currentCount = existing?.length || 0;
  const needed = 10 - currentCount;
  
  if (needed <= 0) {
    console.log(`✅ ${destination.name} already has ${currentCount} restaurants - skipping`);
    return 0;
  }
  
  console.log(`   Need ${needed} more restaurants (currently has ${currentCount})`);
  
  const places = await searchGoogleRestaurants(destination);
  if (places.length === 0) {
    console.log(`❌ No suitable restaurants found for ${destination.name}`);
    return 0;
  }
  
  console.log(`✅ Found ${places.length} top-rated restaurants`);
  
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
      
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (error) {
      console.error(`   ❌ Error processing ${place.name}:`, error);
    }
  }
  
  console.log(`✅ Added ${successCount} real restaurants to ${destination.name}`);
  return successCount;
}

async function completeAllRemainingRestaurants() {
  console.log('🚀 COMPLETING REMAINING 11 DESTINATIONS WITH GOOGLE PLACES API\n');
  
  let totalAdded = 0;
  
  for (const destination of destinations) {
    try {
      const added = await processDestination(destination);
      totalAdded += added;
      
      await new Promise(resolve => setTimeout(resolve, 200));
      
    } catch (error) {
      console.error(`Error processing ${destination.name}:`, error);
    }
  }
  
  // Final count
  const { data: allRestaurants } = await supabase
    .from('restaurants')
    .select('id, destination_id');
  
  const totalCount = allRestaurants?.length || 0;
  
  console.log('\n📊 FINAL SUMMARY:');
  console.log(`✅ New restaurants added: ${totalAdded}`);
  console.log(`✅ Total restaurants: ${totalCount}`);
  console.log(`🎯 Target: 160 restaurants`);
  
  if (totalCount >= 160) {
    console.log('🎉 SUCCESS: 160+ restaurants achieved!');
  } else {
    console.log(`📈 Progress: ${totalCount}/160 (${Math.round(totalCount/160*100)}%)`);
  }
  
  // Count by destination
  const destinationCounts = {};
  allRestaurants?.forEach(r => {
    destinationCounts[r.destination_id] = (destinationCounts[r.destination_id] || 0) + 1;
  });
  
  console.log('\n📍 RESTAURANTS BY DESTINATION:');
  Object.entries(destinationCounts).forEach(([destId, count]) => {
    console.log(`   Destination ${destId}: ${count} restaurants`);
  });
}

completeAllRemainingRestaurants();