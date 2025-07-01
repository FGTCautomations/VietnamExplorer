import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_DATABASE_URL?.match(/https:\/\/([^\.]+)\.supabase\.co/)?.[0];
const supabaseKey = process.env.SUPABASE_DATABASE_URL?.match(/password=([^&]+)/)?.[1];

if (!supabaseUrl || !supabaseKey) {
  console.error('Unable to extract Supabase URL and key from DATABASE_URL');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Comprehensive Vietnamese Festival Data - Authentic festivals with exact dates and detailed descriptions
const vietnameseFestivals = [
  // National/Major Festivals
  {
    name_key: 'festivals.tet_nguyen_dan',
    description_key: 'festivals.tet_nguyen_dan_description',
    name: 'Tết Nguyên Đán (Vietnamese New Year)',
    description: 'The most important festival in Vietnam, celebrating the arrival of spring and the beginning of the lunar new year. Families reunite, prepare special foods like bánh chưng, exchange lucky money in red envelopes, and worship ancestors. Streets are decorated with peach blossoms and kumquat trees. Traditional activities include lion dances, fireworks, and temple visits. The celebration typically lasts for 3-7 days.',
    location: 'Nationwide',
    date_start: '2025-01-29', // Lunar New Year varies yearly
    date_end: '2025-02-05',
    duration: '7 days',
    price: 'Free',
    category: 'Cultural',
    website_url: '',
    destination_id: null, // Nationwide
    ticket_pricing: 'Free public celebration',
    visitor_tips: 'Book accommodations early, expect closures, carry cash, wear red for luck',
    cultural_importance: 'Most significant Vietnamese holiday marking renewal, family unity, and honoring ancestors',
    traditional_activities: 'Ancestor worship, family reunions, lucky money giving, dragon dances, temple visits, special food preparation'
  },
  
  // Ho Chi Minh City Festivals (destination_id: 1)
  {
    name_key: 'festivals.ho_chi_minh_city_festival',
    description_key: 'festivals.ho_chi_minh_city_festival_description',
    name: 'Ho Chi Minh City Festival',
    description: 'Annual festival celebrating the vibrant culture and economic development of Vietnam\'s largest city. Features street performances, food festivals, cultural exhibitions, and international music concerts. The festival showcases both traditional Vietnamese culture and modern urban life, with events held across multiple districts including District 1, District 3, and Thu Duc City.',
    location: 'Ho Chi Minh City center, multiple districts',
    date_start: '2025-05-19', // Around Ho Chi Minh birthday
    date_end: '2025-05-25',
    duration: '7 days',
    price: 'Free-500,000 VND',
    category: 'Cultural',
    website_url: 'https://www.hochiminhcity.gov.vn',
    destination_id: 1,
    ticket_pricing: 'Free outdoor events, 100,000-500,000 VND for concerts',
    visitor_tips: 'Use public transport, book nearby hotels early, try street food vendors',
    cultural_importance: 'Celebrates modern Vietnamese urban culture and the legacy of Ho Chi Minh',
    traditional_activities: 'Street performances, food festivals, art exhibitions, cultural shows, music concerts'
  },
  
  {
    name_key: 'festivals.wandering_souls_festival_hcmc',
    description_key: 'festivals.wandering_souls_festival_hcmc_description',
    name: 'Vu Lan (Wandering Souls Festival)',
    description: 'Buddhist festival honoring deceased ancestors and wandering souls. People visit pagodas, burn incense, and offer food to spirits. In Ho Chi Minh City, major temples like Jade Emperor Pagoda and Vinh Nghiem Pagoda host special ceremonies. Participants wear red or white roses to honor living or deceased mothers. Traditional foods include vegetarian meals and offerings.',
    location: 'Jade Emperor Pagoda, Vinh Nghiem Pagoda, various temples',
    date_start: '2025-08-20', // 15th day of 7th lunar month
    date_end: '2025-08-20',
    duration: '1 day',
    price: 'Free',
    category: 'Religious',
    website_url: '',
    destination_id: 1,
    ticket_pricing: 'Free temple access, donations welcome',
    visitor_tips: 'Dress modestly, remove shoes in temples, bring white or red roses',
    cultural_importance: 'Buddhist tradition of ancestor veneration and showing gratitude to parents',
    traditional_activities: 'Temple visits, incense burning, food offerings, rose wearing ceremony, vegetarian meals'
  },

  // Hanoi Festivals (destination_id: 1002)
  {
    name_key: 'festivals.hanoi_autumn_festival',
    description_key: 'festivals.hanoi_autumn_festival_description',
    name: 'Hanoi Autumn Festival',
    description: 'Celebrates the arrival of autumn in Vietnam\'s capital with cultural performances around Hoan Kiem Lake. Features traditional music, ao dai fashion shows, and local food festivals. The Old Quarter comes alive with lantern displays, street performances, and craft exhibitions. Local artisans demonstrate traditional crafts like silk weaving and lacquerware making.',
    location: 'Old Quarter, Hoan Kiem Lake area',
    date_start: '2025-10-01',
    date_end: '2025-10-07',
    duration: '7 days',
    price: 'Free',
    category: 'Cultural',
    website_url: 'https://www.hanoi.gov.vn',
    destination_id: 1002,
    ticket_pricing: 'Free public events, 50,000-200,000 VND for special shows',
    visitor_tips: 'Walk through Old Quarter in evening, try seasonal specialties, book weekend accommodations early',
    cultural_importance: 'Celebrates Hanoi\'s cultural heritage and the beauty of autumn in northern Vietnam',
    traditional_activities: 'Cultural performances, ao dai shows, lantern displays, craft demonstrations, food festivals'
  },

  {
    name_key: 'festivals.temple_of_literature_festival',
    description_key: 'festivals.temple_of_literature_festival_description',
    name: 'Temple of Literature Festival',
    description: 'Annual festival at Vietnam\'s first university honoring Confucius and academic achievement. Students and scholars participate in traditional ceremonies, calligraphy contests, and poetry readings. The festival celebrates education and literature with performances of traditional music and dance. Special ceremonies honor doctoral graduates and outstanding students.',
    location: 'Temple of Literature, Ba Dinh District',
    date_start: '2025-04-15',
    date_end: '2025-04-17',
    duration: '3 days',
    price: '30,000 VND entrance',
    category: 'Cultural',
    website_url: 'http://www.vanmieu.gov.vn',
    destination_id: 1002,
    ticket_pricing: '30,000 VND temple entrance, special events 50,000-100,000 VND',
    visitor_tips: 'Arrive early for ceremonies, respect quiet areas, try traditional academic foods',
    cultural_importance: 'Honors Confucian values, education, and Vietnam\'s scholarly traditions',
    traditional_activities: 'Academic ceremonies, calligraphy contests, poetry readings, traditional music, student honors'
  },

  // Ha Long Bay Festivals (destination_id: 1003)
  {
    name_key: 'festivals.ha_long_bay_tourism_festival',
    description_key: 'festivals.ha_long_bay_tourism_festival_description',
    name: 'Ha Long Bay Tourism Festival',
    description: 'Biennial festival celebrating the UNESCO World Heritage site with boat parades, water sports competitions, and cultural performances. Features traditional fishing community festivals, seafood gastronomy events, and photography contests. Visitors can experience authentic fishing village life, participate in kayaking competitions, and enjoy evening light shows on the bay.',
    location: 'Ha Long Bay, Bai Chay Beach, fishing villages',
    date_start: '2025-04-30',
    date_end: '2025-05-03',
    duration: '4 days',
    price: '200,000-800,000 VND',
    category: 'Tourism',
    website_url: 'https://www.halongbay.gov.vn',
    destination_id: 1003,
    ticket_pricing: 'Boat tours 200,000-500,000 VND, special events 300,000-800,000 VND',
    visitor_tips: 'Book boat tours in advance, bring waterproof camera, pack layers for weather',
    cultural_importance: 'Celebrates maritime heritage and the natural beauty of Ha Long Bay',
    traditional_activities: 'Boat parades, fishing demonstrations, seafood festivals, water sports, photography contests'
  },

  // Hoi An Festivals (destination_id: 1004)
  {
    name_key: 'festivals.hoi_an_lantern_festival',
    description_key: 'festivals.hoi_an_lantern_festival_description',
    name: 'Hoi An Lantern Festival',
    description: 'Monthly festival held on the 14th day of each lunar month when the ancient town turns off electric lights and illuminates with thousands of colorful lanterns. Locals release floating lanterns on the Thu Bon River while making wishes. Traditional activities include folk performances, local food tastings, and cultural exchanges. The festival creates a magical atmosphere reminiscent of ancient trading days.',
    location: 'Hoi An Ancient Town, Thu Bon River',
    date_start: '2025-01-13', // 14th day of lunar month - recurring monthly
    date_end: '2025-01-13',
    duration: '1 evening (monthly)',
    price: '120,000 VND ancient town ticket',
    category: 'Cultural',
    website_url: 'https://www.hoianworldheritage.org.vn',
    destination_id: 1004,
    ticket_pricing: '120,000 VND ancient town entry, lantern releases 50,000-100,000 VND',
    visitor_tips: 'Arrive before sunset, bring camera with low-light capability, book riverside restaurants',
    cultural_importance: 'Preserves Hoi An\'s ancient trading heritage and spiritual traditions',
    traditional_activities: 'Lantern lighting, river lantern releases, folk performances, traditional games, cultural exchanges'
  },

  {
    name_key: 'festivals.hoi_an_full_moon_festival',
    description_key: 'festivals.hoi_an_full_moon_festival_description',
    name: 'Hoi An Full Moon Festival',
    description: 'Special monthly celebration during the full moon featuring traditional music performances, local handicraft demonstrations, and authentic cuisine. The Japanese Covered Bridge and Chinese Assembly Halls host special ceremonies. Visitors can participate in traditional games, watch silk lantern making, and enjoy performances of traditional Hoi An folk songs.',
    location: 'Japanese Covered Bridge, Chinese Assembly Halls, Ancient Town',
    date_start: '2025-02-12', // Full moon varies monthly
    date_end: '2025-02-12',
    duration: '1 evening (monthly)',
    price: '120,000 VND',
    category: 'Cultural',
    website_url: '',
    destination_id: 1004,
    ticket_pricing: '120,000 VND ancient town entry, workshops 100,000-200,000 VND',
    visitor_tips: 'Check lunar calendar, participate in workshops early, try local specialties',
    cultural_importance: 'Celebrates Hoi An\'s multicultural heritage and artisan traditions',
    traditional_activities: 'Music performances, handicraft demos, cooking classes, traditional games, cultural ceremonies'
  },

  // Sapa Festivals (destination_id: 1005)
  {
    name_key: 'festivals.sapa_love_market_festival',
    description_key: 'festivals.sapa_love_market_festival_description',
    name: 'Sapa Love Market Festival',
    description: 'Traditional ethnic minority festival where young people from H\'mong, Dao, and other tribes gather to find love and celebrate courtship traditions. Features traditional music, dance performances, and authentic ethnic costumes. The festival includes traditional games, handicraft exhibitions, and the famous "love market" where young people court each other through songs and dances.',
    location: 'Sapa town center, ethnic minority villages',
    date_start: '2025-02-14', // Valentine\'s Day timing
    date_end: '2025-02-16',
    duration: '3 days',
    price: 'Free',
    category: 'Cultural',
    website_url: '',
    destination_id: 1005,
    ticket_pricing: 'Free public events, village tours 200,000-400,000 VND',
    visitor_tips: 'Respect local customs, bring warm clothes, hire local guides for villages',
    cultural_importance: 'Preserves ethnic minority courtship traditions and cultural diversity',
    traditional_activities: 'Courtship ceremonies, traditional music and dance, handicraft displays, ethnic games'
  },

  // Da Nang Festivals (destination_id: 1006)
  {
    name_key: 'festivals.da_nang_international_fireworks_festival',
    description_key: 'festivals.da_nang_international_fireworks_festival_description',
    name: 'Da Nang International Fireworks Festival',
    description: 'Annual international competition featuring fireworks teams from around the world competing along the Han River. The festival includes cultural performances, food festivals, and nightly fireworks displays that light up the Dragon Bridge and city skyline. Teams from countries like USA, Italy, France, and Japan participate in themed competitions.',
    location: 'Han River, Dragon Bridge, city center',
    date_start: '2025-06-07',
    date_end: '2025-06-11',
    duration: '5 days',
    price: 'Free viewing areas, 200,000-1,000,000 VND VIP seats',
    category: 'Cultural',
    website_url: 'https://www.danangfireworksfestival.com',
    destination_id: 1006,
    ticket_pricing: 'Free public viewing, VIP riverside seats 200,000-1,000,000 VND',
    visitor_tips: 'Book accommodations months ahead, arrive early for good viewing spots, use public transport',
    cultural_importance: 'International festival showcasing Da Nang as a modern, dynamic city',
    traditional_activities: 'Fireworks competitions, cultural performances, food festivals, international exhibitions'
  },

  // Hue Festivals (destination_id: 1007)
  {
    name_key: 'festivals.hue_festival',
    description_key: 'festivals.hue_festival_description',
    name: 'Hue Traditional Crafts Festival',
    description: 'Biennial festival celebrating the royal heritage and traditional crafts of the former imperial capital. Features royal court music (nha nhac), traditional dance performances, and demonstrations of imperial crafts like silk weaving, lacquerware, and royal cuisine. The Imperial Citadel hosts reenactments of royal ceremonies and traditional festivals.',
    location: 'Imperial Citadel, Royal Tombs, Perfume River',
    date_start: '2025-04-27',
    date_end: '2025-05-02',
    duration: '6 days',
    price: '150,000-500,000 VND',
    category: 'Cultural',
    website_url: 'https://www.huefestival.com',
    destination_id: 1007,
    ticket_pricing: 'Events 150,000-500,000 VND, Imperial Citadel entry 200,000 VND',
    visitor_tips: 'Book early for royal performances, dress respectfully for imperial sites, try royal cuisine',
    cultural_importance: 'Preserves Vietnam\'s imperial heritage and traditional royal culture',
    traditional_activities: 'Royal court music, traditional dances, craft demonstrations, imperial ceremonies, royal cuisine'
  },

  // Can Tho Festivals (destination_id: 1008)
  {
    name_key: 'festivals.ok_om_bok_festival',
    description_key: 'festivals.ok_om_bok_festival_description',
    name: 'Ok Om Bok Festival (Khmer Moon Festival)',
    description: 'Traditional Khmer festival celebrating the full moon and honoring the moon god. Celebrated by the Khmer community in the Mekong Delta with boat races, traditional music, and offerings of rice, bananas, and coconuts. The festival includes ngo boat racing on the Mekong River, traditional Khmer dance performances, and community feasts.',
    location: 'Mekong River, Ninh Kieu Wharf, Khmer pagodas',
    date_start: '2025-11-05', // 15th day of 10th lunar month
    date_end: '2025-11-05',
    duration: '1 day',
    price: 'Free',
    category: 'Religious',
    website_url: '',
    destination_id: 1008,
    ticket_pricing: 'Free public events, boat rides 100,000-200,000 VND',
    visitor_tips: 'Watch boat races from Ninh Kieu Wharf, respect Khmer customs, try traditional Khmer food',
    cultural_importance: 'Important Khmer Buddhist festival celebrating lunar calendar and water blessings',
    traditional_activities: 'Ngo boat races, moon worship ceremonies, traditional Khmer dance, community feasts'
  },

  // Additional Major Festivals
  {
    name_key: 'festivals.hung_kings_temple_festival',
    description_key: 'festivals.hung_kings_temple_festival_description',
    name: 'Hung Kings Temple Festival',
    description: 'National festival honoring the legendary founders of Vietnam held at Hung Temple in Phu Tho Province. Millions of Vietnamese make pilgrimages to pay respects to their ancestors. The festival includes traditional ceremonies, incense offerings, and cultural performances celebrating Vietnamese origins and national identity.',
    location: 'Hung Temple, Phu Tho Province (pilgrims from all destinations)',
    date_start: '2025-04-18', // 10th day of 3rd lunar month
    date_end: '2025-04-18',
    duration: '1 day',
    price: 'Free',
    category: 'Religious',
    website_url: '',
    destination_id: null, // National pilgrimage
    ticket_pricing: 'Free temple access, transportation varies by departure city',
    visitor_tips: 'Expect large crowds, bring incense and flowers, book tours from major cities',
    cultural_importance: 'Most important national festival honoring Vietnamese origins and ancestors',
    traditional_activities: 'Ancestor worship, incense offerings, traditional ceremonies, cultural performances, pilgrimages'
  },

  {
    name_key: 'festivals.mid_autumn_festival',
    description_key: 'festivals.mid_autumn_festival_description',
    name: 'Tết Trung Thu (Mid-Autumn Festival)',
    description: 'Children\'s festival celebrating the full moon with colorful lanterns, lion dances, and mooncakes. Families gather to watch the full moon, children parade with lanterns, and everyone shares mooncakes filled with lotus seeds, mung beans, or salted egg yolks. The festival emphasizes family reunion and children\'s happiness.',
    location: 'Nationwide, especially parks and family homes',
    date_start: '2025-10-06', // 15th day of 8th lunar month
    date_end: '2025-10-06',
    duration: '1 evening',
    price: 'Free',
    category: 'Cultural',
    website_url: '',
    destination_id: null, // Nationwide
    ticket_pricing: 'Free public celebrations, mooncakes 100,000-500,000 VND per box',
    visitor_tips: 'Join families in parks, buy traditional mooncakes, watch lion dances in city centers',
    cultural_importance: 'Traditional festival celebrating family reunion, children\'s joy, and harvest abundance',
    traditional_activities: 'Lantern parades, lion dances, mooncake sharing, moon viewing, children\'s performances'
  }
];

async function addVietnameseFestivals() {
  try {
    console.log('Starting to add Vietnamese festivals to Supabase...');
    
    // Insert festivals one by one to handle any errors gracefully
    for (const festival of vietnameseFestivals) {
      try {
        const { data, error } = await supabase
          .from('festivals')
          .insert([festival])
          .select();
        
        if (error) {
          console.error(`Error adding festival ${festival.name}:`, error);
        } else {
          console.log(`✅ Successfully added: ${festival.name}`);
        }
      } catch (err) {
        console.error(`Error processing festival ${festival.name}:`, err);
      }
    }
    
    console.log('🎉 Finished adding Vietnamese festivals!');
    console.log(`📊 Attempted to add ${vietnameseFestivals.length} festivals`);
    
    // Verify the addition
    const { data: allFestivals, error: countError } = await supabase
      .from('festivals')
      .select('*');
    
    if (!countError) {
      console.log(`📈 Total festivals in database: ${allFestivals.length}`);
    }
    
  } catch (error) {
    console.error('Fatal error adding festivals:', error);
  }
}

// Run the script
addVietnameseFestivals();