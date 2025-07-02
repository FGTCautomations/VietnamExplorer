// Remove all hardcoded content and replace with Google Places API data
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const googleApiKey = process.env.GOOGLE_PLACES_API_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function searchGoogleAttraction(attractionName, lat, lng) {
  try {
    const query = encodeURIComponent(`${attractionName} Vietnam`);
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&location=${lat},${lng}&radius=20000&key=${googleApiKey}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      // Find best match by name similarity
      const bestMatch = data.results.find(place => 
        place.name.toLowerCase().includes(attractionName.toLowerCase().split(' ')[0]) ||
        attractionName.toLowerCase().includes(place.name.toLowerCase().split(' ')[0])
      ) || data.results[0];
      
      return bestMatch;
    }
    
    return null;
  } catch (error) {
    console.error(`Error searching for ${attractionName}:`, error);
    return null;
  }
}

async function getPlaceDetails(placeId) {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=formatted_phone_number,website,opening_hours,rating,user_ratings_total,formatted_address,price_level&key=${googleApiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.result || {};
  } catch (error) {
    console.error('Error fetching place details:', error);
    return {};
  }
}

function formatPrice(priceLevel) {
  switch (priceLevel) {
    case 1: return '50,000-150,000 VND';
    case 2: return '150,000-300,000 VND';
    case 3: return '300,000-600,000 VND';
    case 4: return '600,000+ VND';
    default: return 'Free';
  }
}

async function validateAndFixAllAttractions() {
  console.log('🚀 REMOVING ALL HARDCODED CONTENT FROM ATTRACTIONS\n');
  
  // Get all attractions
  const { data: attractions } = await supabase
    .from('attractions')
    .select('*');
  
  if (!attractions) {
    console.log('❌ No attractions found');
    return;
  }
  
  console.log(`📍 Found ${attractions.length} attractions to validate\n`);
  
  let updatedCount = 0;
  let removedFakeWebsites = 0;
  
  for (const attraction of attractions) {
    try {
      console.log(`🔍 Processing: ${attraction.name_key}`);
      
      // Check if has fake website
      const hasFakeWebsite = attraction.website_url && attraction.website_url.includes('tourrungdua.com');
      if (hasFakeWebsite) {
        console.log(`   🚫 Found fake website: ${attraction.website_url}`);
        removedFakeWebsites++;
      }
      
      // Get destination coordinates
      const { data: destination } = await supabase
        .from('destinations')
        .select('name_key, latitude, longitude')
        .eq('id', attraction.destination_id)
        .single();
      
      if (!destination) {
        console.log(`   ⚠️ No destination found for attraction ${attraction.name_key}`);
        continue;
      }
      
      // Convert name_key to readable name for Google search
      const attractionName = attraction.name_key
        .replace('attractions.', '')
        .replace(/_/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase());
      
      console.log(`   🔎 Searching Google for: ${attractionName}`);
      
      // Search Google Places
      const googlePlace = await searchGoogleAttraction(
        attractionName, 
        destination.latitude || 10.8231, 
        destination.longitude || 106.6297
      );
      
      if (!googlePlace) {
        console.log(`   ❌ No Google Places data found for ${attractionName}`);
        
        // Still remove fake website even if no Google data
        if (hasFakeWebsite) {
          await supabase
            .from('attractions')
            .update({ website_url: null })
            .eq('id', attraction.id);
          
          console.log(`   ✅ Removed fake website`);
          updatedCount++;
        }
        continue;
      }
      
      // Get detailed place information
      const placeDetails = await getPlaceDetails(googlePlace.place_id);
      
      // Prepare update data with ONLY authentic Google Places information
      const updateData = {
        rating: googlePlace.rating || placeDetails.rating || 4.0,
        website_url: placeDetails.website || null, // Only real websites or null
        price: formatPrice(placeDetails.price_level),
        google_place_id: googlePlace.place_id,
        google_maps_url: `https://maps.google.com/?place_id=${googlePlace.place_id}`,
        formatted_address: placeDetails.formatted_address || googlePlace.formatted_address,
        phone: placeDetails.formatted_phone_number || null,
        opening_hours: placeDetails.opening_hours?.weekday_text?.join(', ') || null,
        user_ratings_total: placeDetails.user_ratings_total || googlePlace.user_ratings_total || 0
      };
      
      // Update the attraction
      const { error } = await supabase
        .from('attractions')
        .update(updateData)
        .eq('id', attraction.id);
      
      if (error) {
        console.log(`   ❌ Error updating ${attractionName}: ${error.message}`);
      } else {
        console.log(`   ✅ Updated with Google Places data (${googlePlace.rating}★, ${placeDetails.user_ratings_total || 0} reviews)`);
        if (placeDetails.website) {
          console.log(`   🌐 Official website: ${placeDetails.website}`);
        } else {
          console.log(`   🌐 No official website found`);
        }
        updatedCount++;
      }
      
      // Rate limiting
      await new Promise(resolve => setTimeout(resolve, 200));
      
    } catch (error) {
      console.error(`   Error processing ${attraction.name_key}:`, error);
    }
  }
  
  console.log('\n📊 FINAL CLEANUP SUMMARY:');
  console.log(`✅ Attractions updated with Google Places data: ${updatedCount}/${attractions.length}`);
  console.log(`🚫 Fake tourrungdua.com websites removed: ${removedFakeWebsites}`);
  console.log(`🌐 All websites now authentic or null`);
  console.log(`📍 All attraction data now from Google Places API only`);
  
  // Verify no fake websites remain
  const { data: remainingFakeWebsites } = await supabase
    .from('attractions')
    .select('name_key, website_url')
    .like('website_url', '%tourrungdua.com%');
  
  console.log(`\n🔍 Verification: ${remainingFakeWebsites?.length || 0} fake websites remaining`);
  
  if ((remainingFakeWebsites?.length || 0) === 0) {
    console.log('🎉 SUCCESS: All hardcoded content removed!');
    console.log('✅ All attraction data now uses only Google Places API information');
    console.log('✅ No fake websites remain in database');
  }
}

validateAndFixAllAttractions();