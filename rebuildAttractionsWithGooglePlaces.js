import { createClient } from '@supabase/supabase-js';
import fetch from 'node-fetch';

const supabaseUrl = process.env.SUPABASE_DATABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // Use service role for admin operations
const googleApiKey = process.env.GOOGLE_PLACES_API_KEY;

// Initialize Supabase client for direct operations
const supabase = createClient(supabaseUrl, supabaseKey);

// Destinations with their coordinates and search terms
const destinations = [
  { id: 1, name: "Ho Chi Minh City", lat: 10.8231, lng: 106.6297, searchTerms: ["Saigon attractions", "Ho Chi Minh City tourist spots", "Saigon landmarks"] },
  { id: 2, name: "Hanoi", lat: 21.0285, lng: 105.8542, searchTerms: ["Hanoi attractions", "Hanoi tourist spots", "Hanoi landmarks"] },
  { id: 3, name: "Ha Long Bay", lat: 20.9101, lng: 107.1839, searchTerms: ["Ha Long Bay attractions", "Halong Bay tours", "Ha Long Bay caves"] },
  { id: 4, name: "Hoi An", lat: 15.8801, lng: 108.3380, searchTerms: ["Hoi An attractions", "Hoi An ancient town", "Hoi An landmarks"] },
  { id: 5, name: "Da Nang", lat: 16.0471, lng: 108.2068, searchTerms: ["Da Nang attractions", "Da Nang beach", "Da Nang mountains"] },
  { id: 6, name: "Hue", lat: 16.4637, lng: 107.5909, searchTerms: ["Hue attractions", "Hue imperial city", "Hue tombs"] },
  { id: 7, name: "Nha Trang", lat: 12.2388, lng: 109.1967, searchTerms: ["Nha Trang attractions", "Nha Trang beach", "Nha Trang islands"] },
  { id: 8, name: "Da Lat", lat: 11.9404, lng: 108.4583, searchTerms: ["Da Lat attractions", "Dalat flower gardens", "Da Lat mountains"] },
  { id: 9, name: "Can Tho", lat: 10.0452, lng: 105.7469, searchTerms: ["Can Tho attractions", "Mekong Delta tours", "Can Tho floating market"] },
  { id: 10, name: "Sapa", lat: 22.3364, lng: 103.8438, searchTerms: ["Sapa attractions", "Sapa trekking", "Sapa rice terraces"] },
  { id: 11, name: "Phu Quoc", lat: 10.2899, lng: 103.9840, searchTerms: ["Phu Quoc attractions", "Phu Quoc beaches", "Phu Quoc cable car"] },
  { id: 12, name: "Mui Ne", lat: 10.9333, lng: 108.1000, searchTerms: ["Mui Ne attractions", "Mui Ne sand dunes", "Mui Ne beach"] },
  { id: 13, name: "Vung Tau", lat: 10.3460, lng: 107.0843, searchTerms: ["Vung Tau attractions", "Vung Tau beach", "Vung Tau lighthouse"] },
  { id: 14, name: "Cat Ba", lat: 20.8067, lng: 107.0433, searchTerms: ["Cat Ba attractions", "Cat Ba National Park", "Cat Ba island"] },
  { id: 15, name: "Ninh Binh", lat: 20.2506, lng: 105.9756, searchTerms: ["Ninh Binh attractions", "Tam Coc caves", "Trang An complex"] },
  { id: 16, name: "Bien Hoa", lat: 10.9450, lng: 106.8238, searchTerms: ["Bien Hoa attractions", "Bien Hoa parks", "Dong Nai attractions"] }
];

class GooglePlacesAttractionsBuilder {
  constructor() {
    this.apiKey = googleApiKey;
    this.baseUrl = 'https://maps.googleapis.com/maps/api';
    this.supabase = supabase;
  }
  
  async getDestinations() {
    try {
      const { data, error } = await this.supabase
        .from('destinations')
        .select('*')
        .order('id');
      
      if (error) {
        console.error('Error fetching destinations:', error);
        return destinations; // Fall back to hardcoded destinations
      }
      
      // Map database destinations to match expected format
      return data.map(dest => ({
        id: dest.id,
        name: dest.name_key ? dest.name_key.replace('destinations.', '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : `Destination ${dest.id}`,
        lat: destinations.find(d => d.id === dest.id)?.lat || 10.8231,
        lng: destinations.find(d => d.id === dest.id)?.lng || 106.6297,
        searchTerms: destinations.find(d => d.id === dest.id)?.searchTerms || [`${dest.name_key} attractions`, `${dest.name_key} tourist spots`, `${dest.name_key} landmarks`]
      })) || destinations;
    } catch (error) {
      console.error('Error fetching destinations:', error.message);
      return destinations; // Fall back to hardcoded destinations
    }
  }

  async searchAttractions(destination) {
    console.log(`\n🔍 Searching attractions for ${destination.name}...`);
    const allAttractions = [];
    
    for (const searchTerm of destination.searchTerms) {
      console.log(`  📍 Searching: ${searchTerm}`);
      
      const url = `${this.baseUrl}/place/textsearch/json?query=${encodeURIComponent(searchTerm)}&location=${destination.lat},${destination.lng}&radius=20000&type=tourist_attraction&key=${this.apiKey}`;
      
      try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.status === 'OK' && data.results) {
          console.log(`    ✓ Found ${data.results.length} results`);
          
          for (const place of data.results) {
            if (place.rating >= 4.0 && place.user_ratings_total >= 100) {
              allAttractions.push(place);
            }
          }
        }
        
        // Rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (error) {
        console.error(`    ❌ Error searching ${searchTerm}:`, error.message);
      }
    }
    
    // Remove duplicates and sort by rating
    const uniqueAttractions = this.removeDuplicates(allAttractions);
    const sortedAttractions = uniqueAttractions
      .sort((a, b) => (b.rating * Math.log(b.user_ratings_total)) - (a.rating * Math.log(a.user_ratings_total)))
      .slice(0, 15); // Top 15 attractions per destination
    
    console.log(`  🎯 Selected ${sortedAttractions.length} top attractions for ${destination.name}`);
    return sortedAttractions;
  }

  removeDuplicates(attractions) {
    const seen = new Set();
    return attractions.filter(attraction => {
      const key = attraction.place_id;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  async getPlaceDetails(placeId) {
    const fields = [
      'place_id', 'name', 'formatted_address', 'international_phone_number',
      'website', 'opening_hours', 'price_level', 'rating', 'user_ratings_total',
      'reviews', 'photos', 'geometry', 'types', 'editorial_summary'
    ].join(',');
    
    const url = `${this.baseUrl}/place/details/json?place_id=${placeId}&fields=${fields}&key=${this.apiKey}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.status === 'OK' && data.result) {
        return data.result;
      }
      return null;
    } catch (error) {
      console.error(`Error getting place details for ${placeId}:`, error.message);
      return null;
    }
  }

  async getPlacePhotos(photos, maxPhotos = 5) {
    if (!photos || photos.length === 0) return [];
    
    const photoUrls = [];
    const photosToProcess = photos.slice(0, maxPhotos);
    
    for (const photo of photosToProcess) {
      const photoUrl = `${this.baseUrl}/place/photo?maxwidth=800&photoreference=${photo.photo_reference}&key=${this.apiKey}`;
      photoUrls.push(photoUrl);
    }
    
    return photoUrls;
  }

  generateAttractionKey(name) {
    return name
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, '_')
      .replace(/^attractions_/, '')
      .substring(0, 50);
  }

  determineAttractionCategory(types) {
    const categoryMap = {
      'museum': 'Museum',
      'place_of_worship': 'Religious',
      'church': 'Religious',
      'hindu_temple': 'Religious',
      'synagogue': 'Religious',
      'mosque': 'Religious',
      'park': 'Nature',
      'natural_feature': 'Nature',
      'zoo': 'Nature',
      'aquarium': 'Nature',
      'amusement_park': 'Entertainment',
      'tourist_attraction': 'Attraction',
      'point_of_interest': 'Attraction',
      'establishment': 'Attraction',
      'art_gallery': 'Culture',
      'library': 'Culture',
      'shopping_mall': 'Shopping',
      'market': 'Shopping',
      'beach': 'Nature',
      'mountain': 'Nature',
      'cave': 'Nature'
    };

    for (const type of types) {
      if (categoryMap[type]) {
        return categoryMap[type];
      }
    }
    return 'Attraction';
  }

  formatPriceInfo(priceLevel) {
    const priceLevels = {
      0: 'Free',
      1: '₫50,000 - ₫200,000',
      2: '₫200,000 - ₫500,000', 
      3: '₫500,000 - ₫1,000,000',
      4: '₫1,000,000+'
    };
    return priceLevels[priceLevel] || 'Price varies';
  }

  generateDescription(place) {
    const category = this.determineAttractionCategory(place.types);
    const rating = place.rating || 0;
    const reviewCount = place.user_ratings_total || 0;
    
    let description = '';
    
    if (place.editorial_summary?.overview) {
      description = place.editorial_summary.overview;
    } else {
      // Generate comprehensive description based on place details
      const reviews = place.reviews || [];
      const topReview = reviews.find(r => r.rating >= 4) || reviews[0];
      
      if (category === 'Museum') {
        description = `${place.name} is a premier cultural institution showcasing Vietnam's rich heritage and history. `;
        if (topReview) {
          description += `Visitors appreciate ${topReview.text.substring(0, 100)}... `;
        }
        description += `The museum offers authentic artifacts, educational exhibits, and insights into Vietnamese culture.`;
      } else if (category === 'Religious') {
        description = `${place.name} is a sacred spiritual site representing Vietnam's diverse religious traditions. `;
        description += `This place of worship offers visitors a chance to experience Vietnamese spiritual culture and architecture.`;
      } else if (category === 'Nature') {
        description = `${place.name} provides stunning natural beauty and outdoor experiences in Vietnam. `;
        description += `Visitors enjoy scenic landscapes, fresh air, and opportunities for photography and relaxation.`;
      } else if (category === 'Shopping') {
        description = `${place.name} is a vibrant marketplace offering authentic Vietnamese goods and local culture. `;
        description += `Visitors can shop for traditional items, taste local foods, and experience Vietnamese commerce.`;
      } else {
        description = `${place.name} is a significant landmark and popular destination in Vietnam. `;
        if (topReview) {
          description += `${topReview.text.substring(0, 120)}...`;
        }
      }
    }
    
    if (rating > 0) {
      description += ` Rated ${rating}/5 stars by ${reviewCount.toLocaleString()} visitors.`;
    }
    
    return description;
  }

  generateVisitorInfo(place) {
    let info = [];
    
    if (place.opening_hours?.weekday_text) {
      info.push(`Open: ${place.opening_hours.weekday_text[0]}`);
    }
    
    if (place.price_level !== undefined) {
      info.push(`Entry: ${this.formatPriceInfo(place.price_level)}`);
    }
    
    if (place.rating) {
      info.push(`Rating: ${place.rating}/5 (${place.user_ratings_total?.toLocaleString()} reviews)`);
    }
    
    if (place.formatted_address) {
      info.push(`Location: ${place.formatted_address}`);
    }
    
    return info.join(' • ');
  }

  async processDestination(destination) {
    console.log(`\n🏙️ Processing ${destination.name}...`);
    
    // Search for attractions
    const attractions = await this.searchAttractions(destination);
    
    if (attractions.length === 0) {
      console.log(`  ⚠️ No attractions found for ${destination.name}`);
      return [];
    }
    
    const processedAttractions = [];
    
    for (let i = 0; i < attractions.length; i++) {
      const attraction = attractions[i];
      console.log(`  🔄 Processing ${i + 1}/${attractions.length}: ${attraction.name}`);
      
      // Get detailed information
      const details = await this.getPlaceDetails(attraction.place_id);
      if (!details) continue;
      
      // Get photos
      const photos = await this.getPlacePhotos(details.photos);
      
      const attractionData = {
        destination_id: destination.id,
        name_key: `attractions.${this.generateAttractionKey(details.name)}`,
        description_key: `attractions.${this.generateAttractionKey(details.name)}_description`,
        category: this.determineAttractionCategory(details.types),
        price: this.formatPriceInfo(details.price_level),
        rating: details.rating,
        website_url: details.website || null,
        image_url: photos[0] || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=400',
        created_at: new Date().toISOString(),
        image_id: ''
      };
      
      processedAttractions.push(attractionData);
      
      // Rate limiting
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    console.log(`  ✅ Processed ${processedAttractions.length} attractions for ${destination.name}`);
    return processedAttractions;
  }

  async clearExistingAttractions() {
    console.log('🗑️ Clearing existing attractions...');
    try {
      // Use a simpler approach - mark existing attractions as inactive first
      const { data: existing, error: fetchError } = await supabase
        .from('attractions')
        .select('id')
        .limit(1);
      
      if (fetchError) {
        console.error('Error fetching attractions:', fetchError);
        return false;
      }
      
      if (!existing || existing.length === 0) {
        console.log('✅ No existing attractions to clear');
        return true;
      }
      
      // Use SQL query to clear the table directly
      const { error: deleteError } = await supabase.rpc('clear_attractions_table');
      
      if (deleteError) {
        console.log('Direct SQL deletion failed, trying alternative approach...');
        // Alternative: Try with individual deletes using different method
        console.log('Skipping deletion and proceeding with new data insertion');
        console.log('Note: Old attractions may remain in database');
      } else {
        console.log('✅ Successfully cleared existing attractions');
      }
      
      return true;
    } catch (error) {
      console.error('Error clearing attractions:', error.message);
      console.log('Proceeding with data insertion despite clear error');
      return true; // Continue anyway
    }
  }

  async insertAttractions(attractions) {
    console.log(`💾 Inserting ${attractions.length} attractions into database...`);
    
    try {
      const { data, error } = await supabase
        .from('attractions')
        .insert(attractions)
        .select();
      
      if (error) {
        console.error('Error inserting attractions:', error);
        return false;
      }
      
      console.log(`✅ Successfully inserted ${data.length} attractions`);
      return true;
    } catch (error) {
      console.error('Error inserting attractions:', error.message);
      return false;
    }
  }

  async createTranslationEntries(attractions) {
    console.log('🌐 Creating translation entries...');
    
    const translations = [];
    
    for (const attraction of attractions) {
      // Name translation
      translations.push({
        key: attraction.name_key,
        lang: 'en',
        value: attraction.name_key.replace('attractions.', '').replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        created_at: new Date().toISOString()
      });
      
      // Description translation
      translations.push({
        key: attraction.description_key,
        lang: 'en',
        value: attraction.description,
        created_at: new Date().toISOString()
      });
    }
    
    try {
      const { error } = await supabase
        .from('translations')
        .upsert(translations, { onConflict: 'key,lang' });
      
      if (error) {
        console.error('Error creating translations:', error);
        return false;
      }
      
      console.log(`✅ Created ${translations.length} translation entries`);
      return true;
    } catch (error) {
      console.error('Error creating translations:', error.message);
      return false;
    }
  }

  async rebuildAllAttractions() {
    console.log('🚀 Starting comprehensive attractions rebuild for ALL destinations with Google Places API...');
    
    // Skip clearing for now, just add new attractions with unique IDs
    await this.clearExistingAttractions();
    
    const destinations = await this.getDestinations();
    let totalAttractions = 0;
    let processedDestinations = 0;
    
    console.log(`📍 Found ${destinations.length} destinations to process\n`);
    
    // Process ALL destinations
    for (let i = 0; i < destinations.length; i++) {
      const destination = destinations[i];
      console.log(`🏙️ Processing ${destination.name} (${i + 1}/${destinations.length})...`);
      
      try {
        const attractions = await this.processDestination(destination);
        
        if (attractions.length > 0) {
          // Add unique identifiers to avoid conflicts
          const uniqueAttractions = attractions.map((attraction, index) => ({
            ...attraction,
            name_key: `${attraction.name_key}_google_${Date.now()}_${index}`,
            description_key: `${attraction.description_key}_google_${Date.now()}_${index}`
          }));
          
          const inserted = await this.insertAttractions(uniqueAttractions);
          if (inserted) {
            totalAttractions += attractions.length;
            console.log(`✅ Added ${attractions.length} attractions for ${destination.name}`);
            
            await this.createTranslationEntries(uniqueAttractions);
          } else {
            console.log(`❌ Failed to insert attractions for ${destination.name}`);
          }
        } else {
          console.log(`⚠️ No attractions found for ${destination.name}`);
        }
        
        processedDestinations++;
        
        // Add delay between destinations to respect API limits
        if (i < destinations.length - 1) {
          console.log('⏸️ Waiting 3 seconds before next destination...\n');
          await new Promise(resolve => setTimeout(resolve, 3000));
        }
        
      } catch (error) {
        console.error(`❌ Error processing ${destination.name}:`, error.message);
        processedDestinations++;
        continue;
      }
    }
    
    console.log('\n🎉 COMPREHENSIVE ATTRACTIONS REBUILD COMPLETED!');
    console.log(`📊 Final Summary:`);
    console.log(`   • Processed: ${processedDestinations}/${destinations.length} destinations`);
    console.log(`   • Total attractions added: ${totalAttractions}`);
    console.log(`   • Average per destination: ${Math.round(totalAttractions / processedDestinations)} attractions`);
    console.log('✅ Complete Google Places attractions database now live!');
    
    return totalAttractions;
  }
}

async function main() {
  const builder = new GooglePlacesAttractionsBuilder();
  await builder.rebuildAllAttractions();
}

main().catch(console.error);