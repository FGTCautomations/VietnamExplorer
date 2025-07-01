import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseKey) {
  console.error('SUPABASE_SERVICE_KEY not found');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Vietnamese festivals with correct Supabase schema (snake_case columns)
const vietnameseFestivals = [
  {
    name_key: 'festivals.tet_nguyen_dan',
    description_key: 'Vietnamese Lunar New Year - the most important celebration bringing families together for ancestral worship',
    start_month: 1,
    end_month: 2,
    start_day: 29,
    end_day: 2,
    is_lunar: true,
    lunar_date: '1st day of 1st lunar month',
    destination_id: null, // Nationwide
    category: 'traditional',
    image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80',
    significance: 'Most important Vietnamese holiday celebrating new year and family reunion',
    location: 'Nationwide',
    duration_days: 7,
    ticket_price: 'Free',
    visitor_tips: 'Book accommodations months in advance, bring red envelopes with money for children',
    best_time_to_visit: 'Late January to early February',
    cultural_importance: 'Central to Vietnamese culture, marks the arrival of spring and new beginnings',
    activities: 'Dragon and lion dances, fireworks displays, temple visits, family feasts, ancestor worship'
  },
  {
    name_key: 'festivals.ho_chi_minh_city_festival',
    description_key: 'Annual festival celebrating the vibrant culture and economic development of Vietnam largest city',
    start_month: 5,
    end_month: 5,
    start_day: 19,
    end_day: 25,
    is_lunar: false,
    lunar_date: null,
    destination_id: 1, // Ho Chi Minh City
    category: 'cultural',
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    significance: 'Celebrates modern Vietnamese urban culture and economic progress',
    location: 'Ho Chi Minh City center, multiple districts',
    duration_days: 7,
    ticket_price: 'Free-500,000 VND',
    visitor_tips: 'Use public transport, book nearby hotels early, try street food vendors',
    best_time_to_visit: 'Mid-May',
    cultural_importance: 'Showcases both traditional Vietnamese culture and modern urban life',
    activities: 'Street performances, food festivals, cultural exhibitions, international music concerts'
  },
  {
    name_key: 'festivals.vu_lan_festival',
    description_key: 'Buddhist festival honoring parents and ancestors, also known as Ghost Festival',
    start_month: 8,
    end_month: 8,
    start_day: 15,
    end_day: 15,
    is_lunar: true,
    lunar_date: '15th day of 7th lunar month',
    destination_id: null, // Nationwide
    category: 'religious',
    image_url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80',
    significance: 'Important Buddhist festival for honoring deceased parents and ancestors',
    location: 'Buddhist temples nationwide',
    duration_days: 1,
    ticket_price: 'Free',
    visitor_tips: 'Dress modestly, bring flowers and incense, observe temple etiquette',
    best_time_to_visit: 'Mid-August (lunar calendar)',
    cultural_importance: 'Demonstrates Vietnamese values of filial piety and ancestor veneration',
    activities: 'Temple ceremonies, flower offerings, prayer rituals, vegetarian meals'
  },
  {
    name_key: 'festivals.hanoi_autumn_festival',
    description_key: 'Celebration of Hanoi autumn season with cultural performances and traditional crafts',
    start_month: 10,
    end_month: 10,
    start_day: 1,
    end_day: 7,
    is_lunar: false,
    lunar_date: null,
    destination_id: 1002, // Hanoi
    category: 'cultural',
    image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
    significance: 'Celebrates the beautiful autumn season in Vietnam capital city',
    location: 'Hanoi Old Quarter and Hoan Kiem Lake area',
    duration_days: 7,
    ticket_price: 'Free-200,000 VND',
    visitor_tips: 'Perfect weather for walking tours, enjoy street food and local crafts',
    best_time_to_visit: 'Early October',
    cultural_importance: 'Showcases Hanoi traditional culture and autumn beauty',
    activities: 'Traditional music performances, craft demonstrations, food festivals, art exhibitions'
  },
  {
    name_key: 'festivals.temple_of_literature_festival',
    description_key: 'Traditional ceremony honoring Confucius and celebrating education at Vietnam first university',
    start_month: 2,
    end_month: 2,
    start_day: 10,
    end_day: 15,
    is_lunar: true,
    lunar_date: '10th-15th day of 1st lunar month',
    destination_id: 1002, // Hanoi
    category: 'educational',
    image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80',
    significance: 'Honors education and scholarly achievements at Vietnam first university',
    location: 'Temple of Literature, Hanoi',
    duration_days: 6,
    ticket_price: '30,000 VND',
    visitor_tips: 'Visit early morning for ceremonies, bring camera for traditional architecture',
    best_time_to_visit: 'Mid-February (lunar calendar)',
    cultural_importance: 'Celebrates Vietnamese respect for education and learning',
    activities: 'Confucian ceremonies, calligraphy demonstrations, traditional music, scholarly competitions'
  },
  {
    name_key: 'festivals.ha_long_bay_tourism_festival',
    description_key: 'Annual festival promoting Ha Long Bay natural heritage with cultural performances and tourism activities',
    start_month: 4,
    end_month: 5,
    start_day: 28,
    end_day: 2,
    is_lunar: false,
    lunar_date: null,
    destination_id: 1003, // Ha Long Bay
    category: 'tourism',
    image_url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    significance: 'Promotes Ha Long Bay as UNESCO World Heritage site and tourist destination',
    location: 'Ha Long Bay, Quang Ninh Province',
    duration_days: 5,
    ticket_price: 'Free-300,000 VND',
    visitor_tips: 'Book cruise tours early, try fresh seafood, bring waterproof camera',
    best_time_to_visit: 'Late April to early May',
    cultural_importance: 'Celebrates natural heritage and local fishing culture',
    activities: 'Boat parades, seafood festivals, traditional fishing demonstrations, cultural performances'
  },
  {
    name_key: 'festivals.hoi_an_lantern_festival',
    description_key: 'Monthly celebration recreating ancient trading port atmosphere with beautiful lantern displays',
    start_month: 1,
    end_month: 12,
    start_day: 14,
    end_day: 14,
    is_lunar: true,
    lunar_date: '14th day of every lunar month',
    destination_id: 1004, // Hoi An
    category: 'traditional',
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    significance: 'Monthly celebration preserving Hoi An ancient trading port heritage',
    location: 'Hoi An Ancient Town',
    duration_days: 1,
    ticket_price: 'Free',
    visitor_tips: 'Arrive before sunset, bring camera for lantern reflections, try local street food',
    best_time_to_visit: 'Every full moon night',
    cultural_importance: 'Preserves ancient Vietnamese and Chinese cultural traditions',
    activities: 'Lantern floating, traditional music, street food, cultural performances, night market'
  },
  {
    name_key: 'festivals.hoi_an_full_moon_festival',
    description_key: 'Traditional monthly celebration with lanterns, cultural performances, and river ceremonies',
    start_month: 1,
    end_month: 12,
    start_day: 15,
    end_day: 15,
    is_lunar: true,
    lunar_date: '15th day of every lunar month',
    destination_id: 1004, // Hoi An
    category: 'traditional',
    image_url: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80',
    significance: 'Monthly celebration honoring full moon and ancient traditions',
    location: 'Thu Bon River, Hoi An Ancient Town',
    duration_days: 1,
    ticket_price: 'Free',
    visitor_tips: 'Participate in lantern floating ceremony, dress modestly, respect local customs',
    best_time_to_visit: 'Full moon nights monthly',
    cultural_importance: 'Connects modern visitors with ancient spiritual and cultural practices',
    activities: 'River lantern floating, traditional prayers, cultural performances, night market'
  },
  {
    name_key: 'festivals.sapa_love_market_festival',
    description_key: 'Traditional ethnic minority festival where young people meet to find life partners',
    start_month: 3,
    end_month: 10,
    start_day: 1,
    end_day: 31,
    is_lunar: false,
    lunar_date: null,
    destination_id: 1005, // Sapa
    category: 'traditional',
    image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80',
    significance: 'Traditional ethnic minority courtship festival preserving ancient customs',
    location: 'Khau Vai, Ha Giang (near Sapa)',
    duration_days: 1,
    ticket_price: 'Free',
    visitor_tips: 'Respect ethnic minority customs, bring warm clothing, hire local guide',
    best_time_to_visit: 'March 27th (lunar calendar)',
    cultural_importance: 'Preserves ethnic minority traditions and courtship customs',
    activities: 'Traditional courtship rituals, ethnic music and dance, traditional food, handicraft displays'
  },
  {
    name_key: 'festivals.da_nang_international_fireworks_festival',
    description_key: 'International fireworks competition featuring teams from around the world with spectacular displays',
    start_month: 6,
    end_month: 6,
    start_day: 1,
    end_day: 8,
    is_lunar: false,
    lunar_date: null,
    destination_id: 1006, // Da Nang
    category: 'modern',
    image_url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80',
    significance: 'International festival promoting Da Nang as modern tourist destination',
    location: 'Dragon Bridge area, Han River, Da Nang',
    duration_days: 8,
    ticket_price: 'Free',
    visitor_tips: 'Arrive 2 hours early for best viewing spots, bring folding chairs, try local seafood',
    best_time_to_visit: 'Early June',
    cultural_importance: 'Showcases Vietnam modern development and international cooperation',
    activities: 'International fireworks displays, music concerts, food festivals, cultural exchanges'
  },
  {
    name_key: 'festivals.hue_traditional_crafts_festival',
    description_key: 'Biennial festival celebrating traditional Vietnamese royal crafts and imperial heritage',
    start_month: 4,
    end_month: 4,
    start_day: 20,
    end_day: 28,
    is_lunar: false,
    lunar_date: null,
    destination_id: 1007, // Hue
    category: 'cultural',
    image_url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80',
    significance: 'Celebrates Vietnam royal heritage and traditional craftsmanship',
    location: 'Imperial City of Hue',
    duration_days: 9,
    ticket_price: '200,000-500,000 VND',
    visitor_tips: 'Book tickets early, biennial event, wear comfortable walking shoes',
    best_time_to_visit: 'Mid to late April',
    cultural_importance: 'Preserves royal Vietnamese traditions and imperial arts',
    activities: 'Royal court performances, traditional craft demonstrations, poetry readings, art exhibitions'
  },
  {
    name_key: 'festivals.ok_om_bok_festival',
    description_key: 'Khmer ethnic minority festival celebrating the moon and water with boat races and traditional ceremonies',
    start_month: 10,
    end_month: 11,
    start_day: 15,
    end_day: 15,
    is_lunar: true,
    lunar_date: '15th day of 10th lunar month',
    destination_id: 1008, // Can Tho (Mekong Delta)
    category: 'religious',
    image_url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80',
    significance: 'Important Khmer ethnic festival celebrating moon worship and water blessing',
    location: 'Can Tho, Mekong Delta region',
    duration_days: 3,
    ticket_price: 'Free',
    visitor_tips: 'Respect Khmer customs, try traditional Khmer food, bring camera for boat races',
    best_time_to_visit: 'Mid-October (lunar calendar)',
    cultural_importance: 'Preserves Khmer ethnic minority culture in Southern Vietnam',
    activities: 'Boat races, moon worship ceremonies, traditional Khmer music and dance, ethnic food'
  },
  {
    name_key: 'festivals.hung_kings_temple_festival',
    description_key: 'National festival honoring the legendary founders of Vietnam at their temple in Phu Tho',
    start_month: 4,
    end_month: 4,
    start_day: 10,
    end_day: 10,
    is_lunar: true,
    lunar_date: '10th day of 3rd lunar month',
    destination_id: null, // National holiday
    category: 'national',
    image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80',
    significance: 'National holiday honoring the legendary Hung Kings, founders of Vietnam',
    location: 'Hung Kings Temple, Phu Tho Province',
    duration_days: 1,
    ticket_price: 'Free',
    visitor_tips: 'Expect large crowds, arrive early, bring incense and flowers for offerings',
    best_time_to_visit: '10th day of 3rd lunar month',
    cultural_importance: 'Celebrates Vietnamese national identity and founding mythology',
    activities: 'Temple ceremonies, incense offerings, traditional music, processions, cultural performances'
  },
  {
    name_key: 'festivals.tet_trung_thu',
    description_key: 'Mid-Autumn Festival celebrating children, harvest moon, and family unity with lanterns and mooncakes',
    start_month: 9,
    end_month: 9,
    start_day: 15,
    end_day: 15,
    is_lunar: true,
    lunar_date: '15th day of 8th lunar month',
    destination_id: null, // Nationwide
    category: 'traditional',
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    significance: 'Traditional children festival celebrating harvest moon and family unity',
    location: 'Nationwide, especially in parks and public spaces',
    duration_days: 1,
    ticket_price: 'Free',
    visitor_tips: 'Join families in parks, try traditional mooncakes, bring camera for lantern displays',
    best_time_to_visit: 'Mid-September (lunar calendar)',
    cultural_importance: 'Celebrates children, education, and family bonds in Vietnamese culture',
    activities: 'Lantern parades, lion dances, mooncake sharing, traditional performances, family gatherings'
  }
];

async function addVietnameseFestivals() {
  console.log('Starting to add Vietnamese festivals to Supabase...');
  
  try {
    for (const festival of vietnameseFestivals) {
      console.log(`Adding festival: ${festival.name_key}`);
      
      const { data, error } = await supabase
        .from('festival')
        .insert([festival])
        .select();
      
      if (error) {
        console.error(`Error adding festival ${festival.name_key}:`, error);
      } else {
        console.log(`✅ Successfully added: ${festival.name_key}`);
      }
    }
    
    console.log('🎉 Finished adding Vietnamese festivals!');
    console.log(`📊 Attempted to add ${vietnameseFestivals.length} festivals`);
    
  } catch (error) {
    console.error('Failed to add festivals:', error);
  }
}

addVietnameseFestivals();