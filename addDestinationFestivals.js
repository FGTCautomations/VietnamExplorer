import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

// Vietnamese festivals organized by destination with exact festival dates and cultural details
const destinationFestivals = {
  // Ho Chi Minh City (destination_id: 1)
  1: [
    {
      name_key: 'festivals.tet_nguyen_dan',
      description_key: 'Vietnamese Lunar New Year - the most important celebration bringing families together',
      start_month: 1,
      end_month: 2,
      start_day: 29,
      end_day: 2,
      is_lunar: true,
      lunar_date: '1st day of 1st lunar month',
      category: 'traditional',
      location: 'Citywide - District 1, Chinatown, temples',
      duration_days: 7,
      ticket_price: 'Free',
      significance: 'Most important Vietnamese holiday celebrating new year and family reunion',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    },
    {
      name_key: 'festivals.ho_chi_minh_city_festival',
      description_key: 'Annual celebration of Vietnam largest city culture and economic development',
      start_month: 5,
      end_month: 5,
      start_day: 19,
      end_day: 25,
      is_lunar: false,
      lunar_date: null,
      category: 'cultural',
      location: 'District 1, Nguyen Hue Walking Street',
      duration_days: 7,
      ticket_price: 'Free-500,000 VND',
      significance: 'Celebrates modern Vietnamese urban culture and economic progress',
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    },
    {
      name_key: 'festivals.vu_lan_festival_hcmc',
      description_key: 'Buddhist festival honoring parents and ancestors at Jade Emperor Pagoda',
      start_month: 8,
      end_month: 8,
      start_day: 15,
      end_day: 15,
      is_lunar: true,
      lunar_date: '15th day of 7th lunar month',
      category: 'religious',
      location: 'Jade Emperor Pagoda, Giac Lam Pagoda',
      duration_days: 1,
      ticket_price: 'Free',
      significance: 'Important Buddhist festival for honoring deceased parents',
      image_url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // Hanoi (destination_id: 1002)
  1002: [
    {
      name_key: 'festivals.hanoi_autumn_festival',
      description_key: 'Celebration of Hanoi beautiful autumn season with cultural performances',
      start_month: 10,
      end_month: 10,
      start_day: 1,
      end_day: 7,
      is_lunar: false,
      lunar_date: null,
      category: 'cultural',
      location: 'Old Quarter, Hoan Kiem Lake area',
      duration_days: 7,
      ticket_price: 'Free-200,000 VND',
      significance: 'Celebrates the beautiful autumn season in Vietnam capital',
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80'
    },
    {
      name_key: 'festivals.temple_of_literature_festival',
      description_key: 'Traditional ceremony honoring Confucius and celebrating education',
      start_month: 2,
      end_month: 2,
      start_day: 10,
      end_day: 15,
      is_lunar: true,
      lunar_date: '10th-15th day of 1st lunar month',
      category: 'educational',
      location: 'Temple of Literature, Hanoi',
      duration_days: 6,
      ticket_price: '30,000 VND',
      significance: 'Honors education and scholarly achievements at Vietnam first university',
      image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // Ha Long Bay (destination_id: 1003)
  1003: [
    {
      name_key: 'festivals.ha_long_bay_tourism_festival',
      description_key: 'Annual festival promoting Ha Long Bay natural heritage with cultural performances',
      start_month: 4,
      end_month: 5,
      start_day: 28,
      end_day: 2,
      is_lunar: false,
      lunar_date: null,
      category: 'tourism',
      location: 'Ha Long Bay, Quang Ninh Province',
      duration_days: 5,
      ticket_price: 'Free-300,000 VND',
      significance: 'Promotes Ha Long Bay as UNESCO World Heritage site',
      image_url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // Hoi An (destination_id: 1004)
  1004: [
    {
      name_key: 'festivals.hoi_an_lantern_festival',
      description_key: 'Monthly celebration recreating ancient trading port atmosphere with lanterns',
      start_month: 1,
      end_month: 12,
      start_day: 14,
      end_day: 14,
      is_lunar: true,
      lunar_date: '14th day of every lunar month',
      category: 'traditional',
      location: 'Hoi An Ancient Town',
      duration_days: 1,
      ticket_price: 'Free',
      significance: 'Monthly celebration preserving Hoi An ancient trading heritage',
      image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    },
    {
      name_key: 'festivals.hoi_an_full_moon_festival',
      description_key: 'Traditional monthly celebration with river ceremonies and cultural performances',
      start_month: 1,
      end_month: 12,
      start_day: 15,
      end_day: 15,
      is_lunar: true,
      lunar_date: '15th day of every lunar month',
      category: 'traditional',
      location: 'Thu Bon River, Ancient Town',
      duration_days: 1,
      ticket_price: 'Free',
      significance: 'Monthly celebration honoring full moon and ancient traditions',
      image_url: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // Sapa (destination_id: 1005)
  1005: [
    {
      name_key: 'festivals.sapa_love_market_festival',
      description_key: 'Traditional ethnic minority festival where young people meet to find partners',
      start_month: 3,
      end_month: 3,
      start_day: 27,
      end_day: 27,
      is_lunar: true,
      lunar_date: '27th day of 3rd lunar month',
      category: 'traditional',
      location: 'Khau Vai, Ha Giang (near Sapa)',
      duration_days: 1,
      ticket_price: 'Free',
      significance: 'Traditional ethnic minority courtship festival preserving ancient customs',
      image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // Da Nang (destination_id: 1006)
  1006: [
    {
      name_key: 'festivals.da_nang_international_fireworks_festival',
      description_key: 'International fireworks competition featuring teams from around the world',
      start_month: 6,
      end_month: 6,
      start_day: 1,
      end_day: 8,
      is_lunar: false,
      lunar_date: null,
      category: 'modern',
      location: 'Dragon Bridge area, Han River',
      duration_days: 8,
      ticket_price: 'Free',
      significance: 'International festival promoting Da Nang as modern tourist destination',
      image_url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // Hue (destination_id: 1007)
  1007: [
    {
      name_key: 'festivals.hue_traditional_crafts_festival',
      description_key: 'Biennial festival celebrating traditional Vietnamese royal crafts and heritage',
      start_month: 4,
      end_month: 4,
      start_day: 20,
      end_day: 28,
      is_lunar: false,
      lunar_date: null,
      category: 'cultural',
      location: 'Imperial City of Hue',
      duration_days: 9,
      ticket_price: '200,000-500,000 VND',
      significance: 'Celebrates Vietnam royal heritage and traditional craftsmanship',
      image_url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80'
    }
  ],

  // Can Tho (destination_id: 1008)
  1008: [
    {
      name_key: 'festivals.ok_om_bok_festival',
      description_key: 'Khmer ethnic minority festival celebrating the moon and water with boat races',
      start_month: 10,
      end_month: 11,
      start_day: 15,
      end_day: 15,
      is_lunar: true,
      lunar_date: '15th day of 10th lunar month',
      category: 'religious',
      location: 'Can Tho, Mekong Delta region',
      duration_days: 3,
      ticket_price: 'Free',
      significance: 'Important Khmer ethnic festival celebrating moon worship',
      image_url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80'
    }
  ]
};

// National festivals (no specific destination)
const nationalFestivals = [
  {
    name_key: 'festivals.hung_kings_temple_festival',
    description_key: 'National festival honoring the legendary founders of Vietnam',
    start_month: 4,
    end_month: 4,
    start_day: 10,
    end_day: 10,
    is_lunar: true,
    lunar_date: '10th day of 3rd lunar month',
    destination_id: null,
    category: 'national',
    location: 'Hung Kings Temple, Phu Tho Province',
    duration_days: 1,
    ticket_price: 'Free',
    significance: 'National holiday honoring the legendary Hung Kings, founders of Vietnam',
    image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80'
  },
  {
    name_key: 'festivals.tet_trung_thu',
    description_key: 'Mid-Autumn Festival celebrating children, harvest moon, and family unity',
    start_month: 9,
    end_month: 9,
    start_day: 15,
    end_day: 15,
    is_lunar: true,
    lunar_date: '15th day of 8th lunar month',
    destination_id: null,
    category: 'traditional',
    location: 'Nationwide, especially in parks and public spaces',
    duration_days: 1,
    ticket_price: 'Free',
    significance: 'Traditional children festival celebrating harvest moon and family unity',
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
  }
];

async function addDestinationFestivals() {
  console.log('Starting to add Vietnamese festivals to their specific destinations...');
  
  let totalAdded = 0;
  let totalErrors = 0;
  
  try {
    // Add destination-specific festivals
    for (const [destinationId, festivals] of Object.entries(destinationFestivals)) {
      console.log(`\n🏛️ Adding festivals for destination ${destinationId}:`);
      
      for (const festival of festivals) {
        try {
          const festivalData = {
            ...festival,
            destination_id: parseInt(destinationId)
          };
          
          console.log(`  Adding: ${festival.name_key}`);
          
          const { data, error } = await supabase
            .from('festival')
            .insert([festivalData])
            .select();
          
          if (error) {
            console.error(`  ❌ Error adding ${festival.name_key}:`, error.message);
            totalErrors++;
          } else {
            console.log(`  ✅ Successfully added: ${festival.name_key}`);
            totalAdded++;
          }
        } catch (err) {
          console.error(`  ❌ Failed to add ${festival.name_key}:`, err.message);
          totalErrors++;
        }
      }
    }
    
    // Add national festivals
    console.log('\n🇻🇳 Adding national festivals:');
    for (const festival of nationalFestivals) {
      try {
        console.log(`  Adding: ${festival.name_key}`);
        
        const { data, error } = await supabase
          .from('festival')
          .insert([festival])
          .select();
        
        if (error) {
          console.error(`  ❌ Error adding ${festival.name_key}:`, error.message);
          totalErrors++;
        } else {
          console.log(`  ✅ Successfully added: ${festival.name_key}`);
          totalAdded++;
        }
      } catch (err) {
        console.error(`  ❌ Failed to add ${festival.name_key}:`, err.message);
        totalErrors++;
      }
    }
    
    console.log('\n🎉 Festival addition completed!');
    console.log(`📊 Summary:`);
    console.log(`   ✅ Successfully added: ${totalAdded} festivals`);
    console.log(`   ❌ Errors encountered: ${totalErrors} festivals`);
    console.log(`   🏛️ Destinations with festivals: ${Object.keys(destinationFestivals).length}`);
    console.log(`   🇻🇳 National festivals: ${nationalFestivals.length}`);
    
  } catch (error) {
    console.error('Failed to add festivals:', error.message);
  }
}

addDestinationFestivals();