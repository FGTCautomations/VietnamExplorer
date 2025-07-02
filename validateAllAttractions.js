// Validate all attractions against Google Places API and remove any fake data
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const googleApiKey = process.env.GOOGLE_PLACES_API_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function searchGoogleAttraction(attractionName, lat, lng) {
  try {
    const query = encodeURIComponent(attractionName);
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&location=${lat},${lng}&radius=5000&key=${googleApiKey}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      const place = data.results[0];
      return {
        found: true,
        rating: place.rating || null,
        user_ratings_total: place.user_ratings_total || 0,
        place_id: place.place_id,
        formatted_address: place.formatted_address,
        types: place.types || []
      };
    }
    
    return { found: false };
  } catch (error) {
    console.error(`Error searching for ${attractionName}:`, error);
    return { found: false };
  }
}

async function getPlaceDetails(placeId) {
  try {
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=website,formatted_phone_number,opening_hours&key=${googleApiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.result || {};
  } catch (error) {
    console.error('Error fetching place details:', error);
    return {};
  }
}

async function validateAllAttractions() {
  console.log('🔍 VALIDATING ALL ATTRACTIONS AGAINST GOOGLE PLACES API\n');
  
  // Get all attractions with their destination coordinates
  const { data: attractions, error } = await supabase
    .from('attractions')
    .select(`
      id,
      name_key,
      destination_id,
      website_url,
      rating,
      destinations (
        name_key,
        latitude,
        longitude
      )
    `);
  
  if (error) {
    console.error('Error fetching attractions:', error);
    return;
  }
  
  console.log(`Found ${attractions.length} attractions to validate\n`);
  
  let validatedCount = 0;
  let updatedCount = 0;
  let invalidCount = 0;
  
  for (const attraction of attractions) {
    try {
      // Extract attraction name from name_key
      const attractionName = attraction.name_key.replace('attractions.', '').replace(/_/g, ' ');
      
      console.log(`🔍 Validating: ${attractionName}`);
      
      const lat = attraction.destinations?.latitude || 10.8231; // Default to Ho Chi Minh City
      const lng = attraction.destinations?.longitude || 106.6297;
      
      const googleData = await searchGoogleAttraction(attractionName, lat, lng);
      
      if (googleData.found) {
        console.log(`✅ FOUND: ${attractionName} (${googleData.rating}★, ${googleData.user_ratings_total} reviews)`);
        
        // Get additional details if place_id exists
        let updates = {
          rating: googleData.rating ? googleData.rating.toString() : attraction.rating
        };
        
        if (googleData.place_id) {
          const details = await getPlaceDetails(googleData.place_id);
          
          // Only update website_url if it's currently fake or null
          if (details.website && (!attraction.website_url || attraction.website_url.includes('tourrungdua.com'))) {
            updates.website_url = details.website;
            console.log(`   🌐 Updated website: ${details.website}`);
          } else if (attraction.website_url && attraction.website_url.includes('tourrungdua.com')) {
            updates.website_url = null;
            console.log(`   🗑️ Removed fake website: ${attraction.website_url}`);
          }
        }
        
        // Update the attraction with validated data
        const { error: updateError } = await supabase
          .from('attractions')
          .update(updates)
          .eq('id', attraction.id);
        
        if (updateError) {
          console.error(`   ❌ Error updating ${attractionName}:`, updateError.message);
        } else {
          updatedCount++;
        }
        
        validatedCount++;
      } else {
        console.log(`❌ NOT FOUND: ${attractionName} - May need manual verification`);
        invalidCount++;
      }
      
      // Small delay to respect API limits
      await new Promise(resolve => setTimeout(resolve, 100));
      
    } catch (error) {
      console.error(`Error processing ${attraction.name_key}:`, error);
    }
  }
  
  console.log('\n📊 VALIDATION SUMMARY:');
  console.log(`✅ Attractions validated: ${validatedCount}`);
  console.log(`🔄 Attractions updated: ${updatedCount}`);
  console.log(`❌ Attractions not found: ${invalidCount}`);
  console.log(`📍 Total attractions checked: ${attractions.length}`);
  
  if (invalidCount > 0) {
    console.log('\n⚠️ Note: Attractions not found may need manual verification or have different names');
  }
  
  // Final check for any remaining fake websites
  const { data: remainingFake, error: checkError } = await supabase
    .from('attractions')
    .select('id, name_key, website_url')
    .like('website_url', '%tourrungdua.com%');
  
  if (checkError) {
    console.error('Error checking for remaining fake websites:', checkError);
  } else if (remainingFake.length === 0) {
    console.log('\n🎉 SUCCESS: NO fake tourrungdua.com websites remain in attractions!');
  } else {
    console.log(`\n⚠️ WARNING: ${remainingFake.length} fake websites still found:`);
    remainingFake.forEach(attraction => {
      console.log(`   - ${attraction.name_key}: ${attraction.website_url}`);
    });
  }
}

validateAllAttractions();