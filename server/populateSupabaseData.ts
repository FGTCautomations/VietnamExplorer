import { supabase } from './supabaseClient';

async function populateSupabaseWithCoreData() {
  console.log('🚀 Populating Supabase with core travel data...');
  
  try {
    // Insert destinations
    console.log('📍 Inserting destinations...');
    const { data: destData, error: destError } = await supabase
      .from('destinations')
      .upsert([
        {
          id: 1,
          slug: 'ho-chi-minh-city',
          name_key: 'Ho Chi Minh City',
          description_key: 'Vietnam\'s largest city and economic hub, formerly known as Saigon',
          featured: true,
          rating: 4.5,
          attraction_count: 6
        },
        {
          id: 1002,
          slug: 'hanoi',
          name_key: 'Hanoi',
          description_key: 'The capital city of Vietnam, rich in history and culture',
          featured: true,
          rating: 4.4,
          attraction_count: 6
        },
        {
          id: 1003,
          slug: 'ha-long-bay',
          name_key: 'Ha Long Bay',
          description_key: 'UNESCO World Heritage site famous for limestone karsts and emerald waters',
          featured: true,
          rating: 4.6,
          attraction_count: 5
        },
        {
          id: 1004,
          slug: 'hoi-an',
          name_key: 'Hoi An',
          description_key: 'Ancient town with well-preserved architecture and lantern-lit streets',
          featured: true,
          rating: 4.5,
          attraction_count: 6
        },
        {
          id: 1005,
          slug: 'sapa',
          name_key: 'Sapa',
          description_key: 'Mountain town known for terraced rice fields and ethnic minority cultures',
          featured: true,
          rating: 4.3,
          attraction_count: 6
        },
        {
          id: 1006,
          slug: 'da-nang',
          name_key: 'Da Nang',
          description_key: 'Coastal city with beautiful beaches and the famous Dragon Bridge',
          featured: true,
          rating: 4.2,
          attraction_count: 5
        }
      ], {
        onConflict: 'id'
      });

    if (destError) {
      console.error('❌ Destination error:', destError);
    } else {
      console.log('✅ Destinations inserted successfully');
    }

    // Insert attractions
    console.log('🏛️ Inserting attractions...');
    const { data: attrData, error: attrError } = await supabase
      .from('attractions')
      .upsert([
        {
          id: 1,
          destination_id: 1,
          name_key: 'War Remnants Museum',
          description_key: 'Museum showcasing the Vietnam War from Vietnamese perspective',
          category: 'Museum',
          price: 'Free',
          rating: 4.3
        },
        {
          id: 2,
          destination_id: 1,
          name_key: 'Ben Thanh Market',
          description_key: 'Famous central market for shopping and Vietnamese street food',
          category: 'Market',
          price: 'Free entry',
          rating: 4.1
        },
        {
          id: 3,
          destination_id: 1,
          name_key: 'Independence Palace',
          description_key: 'Historic palace, former workplace of the President of South Vietnam',
          category: 'Historical Site',
          price: '40,000 VND',
          rating: 4.2
        },
        {
          id: 4,
          destination_id: 1,
          name_key: 'Cu Chi Tunnels',
          description_key: 'Historic tunnel network used during the Vietnam War',
          category: 'Historical Site',
          price: '110,000 VND',
          rating: 4.4
        },
        {
          id: 5,
          destination_id: 1,
          name_key: 'Notre Dame Cathedral',
          description_key: 'Historic French colonial cathedral in the heart of the city',
          category: 'Religious Site',
          price: 'Free',
          rating: 4.2
        },
        {
          id: 6,
          destination_id: 1,
          name_key: 'Jade Emperor Pagoda',
          description_key: 'Atmospheric Taoist temple filled with incense and statues',
          category: 'Temple',
          price: 'Free',
          rating: 4.3
        },
        {
          id: 7,
          destination_id: 1002,
          name_key: 'Temple of Literature',
          description_key: 'Vietnam\'s first university and temple dedicated to Confucius',
          category: 'Temple',
          price: '30,000 VND',
          rating: 4.4
        },
        {
          id: 8,
          destination_id: 1002,
          name_key: 'Hoan Kiem Lake',
          description_key: 'Scenic lake in the heart of Hanoi\'s Old Quarter',
          category: 'Lake',
          price: 'Free',
          rating: 4.3
        },
        {
          id: 9,
          destination_id: 1002,
          name_key: 'Ho Chi Minh Mausoleum',
          description_key: 'Final resting place of Vietnam\'s revolutionary leader',
          category: 'Historical Site',
          price: 'Free',
          rating: 4.2
        },
        {
          id: 10,
          destination_id: 1002,
          name_key: 'Old Quarter',
          description_key: 'Historic area with narrow streets and traditional architecture',
          category: 'Cultural District',
          price: 'Free',
          rating: 4.5
        },
        {
          id: 11,
          destination_id: 1002,
          name_key: 'Vietnam Museum of Ethnology',
          description_key: 'Museum showcasing Vietnam\'s diverse ethnic groups',
          category: 'Museum',
          price: '40,000 VND',
          rating: 4.4
        },
        {
          id: 12,
          destination_id: 1002,
          name_key: 'One Pillar Pagoda',
          description_key: 'Historic Buddhist temple built in 1049',
          category: 'Temple',
          price: 'Free',
          rating: 4.1
        },
        {
          id: 13,
          destination_id: 1003,
          name_key: 'Ha Long Bay Cruise',
          description_key: 'Scenic cruise through limestone karsts and emerald waters',
          category: 'Natural Wonder',
          price: '500,000-2,000,000 VND',
          rating: 4.6
        },
        {
          id: 14,
          destination_id: 1003,
          name_key: 'Sung Sot Cave',
          description_key: 'Impressive cave with stunning stalactites and stalagmites',
          category: 'Cave',
          price: '200,000 VND',
          rating: 4.4
        },
        {
          id: 15,
          destination_id: 1003,
          name_key: 'Ti Top Island',
          description_key: 'Small island with beach and panoramic viewpoint',
          category: 'Island',
          price: '150,000 VND',
          rating: 4.3
        }
      ], {
        onConflict: 'id'
      });

    if (attrError) {
      console.error('❌ Attraction error:', attrError);
    } else {
      console.log('✅ Attractions inserted successfully');
    }

    // Insert restaurants
    console.log('🍜 Inserting restaurants...');
    const { data: restData, error: restError } = await supabase
      .from('restaurants')
      .upsert([
        {
          id: 1,
          destination_id: 1,
          name_key: 'Pho 2000',
          description_key: 'Famous pho restaurant where Bill Clinton dined',
          category: 'Vietnamese',
          price_range: '50,000-100,000 VND',
          rating: 4.2
        },
        {
          id: 2,
          destination_id: 1,
          name_key: 'The Deck Saigon',
          description_key: 'Upscale riverside restaurant with Western and Asian cuisine',
          category: 'International',
          price_range: '300,000-500,000 VND',
          rating: 4.4
        },
        {
          id: 3,
          destination_id: 1,
          name_key: 'Quan An Ngon',
          description_key: 'Popular restaurant serving traditional Vietnamese street food',
          category: 'Vietnamese',
          price_range: '100,000-200,000 VND',
          rating: 4.3
        },
        {
          id: 4,
          destination_id: 1002,
          name_key: 'Madame Hinh',
          description_key: 'Traditional family-run restaurant famous for banh cuon',
          category: 'Vietnamese',
          price_range: '50,000-150,000 VND',
          rating: 4.5
        },
        {
          id: 5,
          destination_id: 1002,
          name_key: 'Green Tangerine',
          description_key: 'French-Vietnamese fusion in a colonial villa',
          category: 'Fusion',
          price_range: '400,000-600,000 VND',
          rating: 4.3
        },
        {
          id: 6,
          destination_id: 1003,
          name_key: 'Bien Mo Floating Restaurant',
          description_key: 'Seafood restaurant on floating platform in Ha Long Bay',
          category: 'Seafood',
          price_range: '200,000-400,000 VND',
          rating: 4.2
        }
      ], {
        onConflict: 'id'
      });

    if (restError) {
      console.error('❌ Restaurant error:', restError);
    } else {
      console.log('✅ Restaurants inserted successfully');
    }

    // Insert festivals
    console.log('🎉 Inserting festivals...');
    const { data: festData, error: festError } = await supabase
      .from('festivals')
      .upsert([
        {
          id: 1,
          destination_id: 1,
          name_key: 'Tet Festival',
          description_key: 'Vietnamese Lunar New Year - the most important celebration',
          start_month: 1,
          end_month: 2,
          start_day: 29,
          end_day: 2,
          is_lunar: true,
          category: 'Cultural'
        },
        {
          id: 2,
          destination_id: 1,
          name_key: 'Mid-Autumn Festival',
          description_key: 'Traditional festival celebrating harvest and family reunions',
          start_month: 9,
          end_month: 9,
          start_day: 15,
          end_day: 15,
          is_lunar: true,
          category: 'Cultural'
        },
        {
          id: 3,
          destination_id: 1002,
          name_key: 'Hanoi Festival',
          description_key: 'Annual celebration of the capital city\'s culture and history',
          start_month: 10,
          end_month: 10,
          start_day: 1,
          end_day: 10,
          is_lunar: false,
          category: 'Cultural'
        },
        {
          id: 4,
          destination_id: 1002,
          name_key: 'Temple of Literature Festival',
          description_key: 'Traditional ceremony honoring Confucius and education',
          start_month: 2,
          end_month: 2,
          start_day: 1,
          end_day: 7,
          is_lunar: false,
          category: 'Religious'
        },
        {
          id: 5,
          destination_id: 1003,
          name_key: 'Ha Long Bay Tourism Festival',
          description_key: 'Celebration of the region\'s natural beauty and tourism',
          start_month: 4,
          end_month: 5,
          start_day: 28,
          end_day: 2,
          is_lunar: false,
          category: 'Tourism'
        },
        {
          id: 6,
          destination_id: 1004,
          name_key: 'Hoi An Lantern Festival',
          description_key: 'Monthly festival with lanterns and traditional performances',
          start_month: 1,
          end_month: 12,
          start_day: 14,
          end_day: 14,
          is_lunar: true,
          category: 'Cultural'
        }
      ], {
        onConflict: 'id'
      });

    if (festError) {
      console.error('❌ Festival error:', festError);
    } else {
      console.log('✅ Festivals inserted successfully');
    }

    console.log('🎊 All core data successfully populated in Supabase!');
    return true;
    
  } catch (error) {
    console.error('💥 Failed to populate Supabase:', error);
    return false;
  }
}

export { populateSupabaseWithCoreData };

// Run the population function immediately
populateSupabaseWithCoreData();