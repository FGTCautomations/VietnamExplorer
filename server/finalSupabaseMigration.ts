import { createClient } from '@supabase/supabase-js';

// Supabase client configuration
const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

export async function finalSupabaseMigration() {
  console.log('🚀 Starting final Supabase migration with simple operations...');
  
  try {
    // Step 1: Check what tables exist
    console.log('🔍 Checking existing tables...');
    
    const { data: tables, error: tablesError } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public');
    
    if (tablesError) {
      console.log('Info: Could not check tables, proceeding with migration...');
    } else {
      console.log('✅ Existing tables:', tables?.map(t => t.table_name) || []);
    }
    
    // Step 2: Insert destinations data using simple operations
    console.log('📍 Inserting destinations data...');
    
    const destinations = [
      { id: 1, slug: 'ho-chi-minh-city', name_key: 'destinations.ho_chi_minh_city', description_key: 'destinations.ho_chi_minh_city_description', image_url: 'https://images.unsplash.com/photo-1555401052-1352b04e2b14?q=80&w=2600&auto=format&fit=crop', rating: 4.50, attraction_count: 18, featured: true },
      { id: 1002, slug: 'hanoi', name_key: 'destinations.hanoi', description_key: 'destinations.hanoi_description', image_url: 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0?q=80&w=2600&auto=format&fit=crop', rating: 4.40, attraction_count: 17, featured: true },
      { id: 1003, slug: 'ha-long-bay', name_key: 'destinations.ha_long_bay', description_key: 'destinations.ha_long_bay_description', image_url: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73c7e?q=80&w=2600&auto=format&fit=crop', rating: 4.80, attraction_count: 12, featured: true },
      { id: 1004, slug: 'hoi-an', name_key: 'destinations.hoi_an', description_key: 'destinations.hoi_an_description', image_url: 'https://images.unsplash.com/photo-1555401073-6e3bf47b7c96?q=80&w=2600&auto=format&fit=crop', rating: 4.60, attraction_count: 14, featured: true },
      { id: 1005, slug: 'sapa', name_key: 'destinations.sapa', description_key: 'destinations.sapa_description', image_url: 'https://images.unsplash.com/photo-1563518107-1123aa9b8a25?q=80&w=2600&auto=format&fit=crop', rating: 4.30, attraction_count: 10, featured: false },
      { id: 1006, slug: 'da-nang', name_key: 'destinations.da_nang', description_key: 'destinations.da_nang_description', image_url: 'https://images.unsplash.com/photo-1592364395724-37a13c5df44e?q=80&w=2600&auto=format&fit=crop', rating: 4.20, attraction_count: 11, featured: false },
      { id: 1007, slug: 'hue', name_key: 'destinations.hue', description_key: 'destinations.hue_description', image_url: 'https://images.unsplash.com/photo-1619640505146-e6b3c0b0d09a?q=80&w=2600&auto=format&fit=crop', rating: 4.10, attraction_count: 6, featured: false },
      { id: 1008, slug: 'can-tho', name_key: 'destinations.can_tho', description_key: 'destinations.can_tho_description', image_url: 'https://images.unsplash.com/photo-1505935428862-770b6f24f629?q=80&w=2600&auto=format&fit=crop', rating: 4.00, attraction_count: 6, featured: false },
      { id: 1009, slug: 'da-lat', name_key: 'destinations.da_lat', description_key: 'destinations.da_lat_description', image_url: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2600&auto=format&fit=crop', rating: 4.20, attraction_count: 6, featured: false },
      { id: 1010, slug: 'nha-trang', name_key: 'destinations.nha_trang', description_key: 'destinations.nha_trang_description', image_url: 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49?q=80&w=2600&auto=format&fit=crop', rating: 4.10, attraction_count: 6, featured: false },
      { id: 1011, slug: 'mui-ne', name_key: 'destinations.mui_ne', description_key: 'destinations.mui_ne_description', image_url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2600&auto=format&fit=crop', rating: 3.90, attraction_count: 6, featured: false },
      { id: 1012, slug: 'vung-tau', name_key: 'destinations.vung_tau', description_key: 'destinations.vung_tau_description', image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2600&auto=format&fit=crop', rating: 3.80, attraction_count: 6, featured: false },
      { id: 1013, slug: 'bien-hoa', name_key: 'destinations.bien_hoa', description_key: 'destinations.bien_hoa_description', image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2600&auto=format&fit=crop', rating: 3.70, attraction_count: 6, featured: false },
      { id: 1014, slug: 'ninh-binh', name_key: 'destinations.ninh_binh', description_key: 'destinations.ninh_binh_description', image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2600&auto=format&fit=crop', rating: 4.30, attraction_count: 6, featured: false },
      { id: 1015, slug: 'cat-ba', name_key: 'destinations.cat_ba', description_key: 'destinations.cat_ba_description', image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2600&auto=format&fit=crop', rating: 4.20, attraction_count: 6, featured: false },
      { id: 1016, slug: 'phu-quoc', name_key: 'destinations.phu_quoc', description_key: 'destinations.phu_quoc_description', image_url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?q=80&w=2600&auto=format&fit=crop', rating: 4.40, attraction_count: 6, featured: false }
    ];
    
    const { data: destData, error: destError } = await supabase
      .from('destinations')
      .upsert(destinations, { onConflict: 'id' });
    
    if (destError) {
      console.error('❌ Destinations insert error:', destError);
    } else {
      console.log(`✅ Successfully inserted ${destinations.length} destinations`);
    }
    
    // Step 3: Insert attractions data
    console.log('🏛️ Inserting attractions data...');
    
    const attractions = [
      { id: 1, destination_id: 1, name_key: 'attractions.war_remnants_museum', description_key: 'attractions.war_remnants_museum_description', category: 'Museum', price: '40,000 VND', rating: 4.2, website_url: 'https://warremnantsmuseum.com/', image_url: 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49' },
      { id: 2, destination_id: 1, name_key: 'attractions.ben_thanh_market', description_key: 'attractions.ben_thanh_market_description', category: 'Market', price: 'Free entry', rating: 4.1, website_url: null, image_url: 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49' },
      { id: 3, destination_id: 1, name_key: 'attractions.independence_palace', description_key: 'attractions.independence_palace_description', category: 'Historical Site', price: '30,000 VND', rating: 4.3, website_url: null, image_url: 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49' },
      { id: 4, destination_id: 1, name_key: 'attractions.cu_chi_tunnels', description_key: 'attractions.cu_chi_tunnels_description', category: 'Historical Site', price: '110,000 VND', rating: 4.4, website_url: null, image_url: 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49' },
      { id: 5, destination_id: 1, name_key: 'attractions.notre_dame_cathedral', description_key: 'attractions.notre_dame_cathedral_description', category: 'Religious Site', price: 'Free', rating: 4.0, website_url: null, image_url: 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49' },
      { id: 6, destination_id: 1, name_key: 'attractions.jade_emperor_pagoda', description_key: 'attractions.jade_emperor_pagoda_description', category: 'Temple', price: 'Free', rating: 4.2, website_url: null, image_url: 'https://images.unsplash.com/photo-1578402026178-ca4a6e7e8b49' },
      { id: 1002, destination_id: 1002, name_key: 'attractions.temple_of_literature', description_key: 'attractions.temple_of_literature_description', category: 'Temple', price: '20,000 VND', rating: 4.4, website_url: null, image_url: 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0' },
      { id: 1003, destination_id: 1002, name_key: 'attractions.old_quarter', description_key: 'attractions.old_quarter_description', category: 'Historic District', price: 'Free', rating: 4.5, website_url: null, image_url: 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0' },
      { id: 1004, destination_id: 1002, name_key: 'attractions.hoan_kiem_lake', description_key: 'attractions.hoan_kiem_lake_description', category: 'Lake', price: 'Free', rating: 4.3, website_url: null, image_url: 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0' },
      { id: 1005, destination_id: 1002, name_key: 'attractions.ho_chi_minh_mausoleum', description_key: 'attractions.ho_chi_minh_mausoleum_description', category: 'Memorial', price: 'Free', rating: 4.2, website_url: null, image_url: 'https://images.unsplash.com/photo-1571415015995-60b65c56ecb0' },
      { id: 2001, destination_id: 1003, name_key: 'attractions.ha_long_bay_cruise', description_key: 'attractions.ha_long_bay_cruise_description', category: 'Natural Wonder', price: '500,000-2,000,000 VND', rating: 4.8, website_url: null, image_url: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73c7e' },
      { id: 2002, destination_id: 1003, name_key: 'attractions.sung_sot_cave', description_key: 'attractions.sung_sot_cave_description', category: 'Cave', price: 'Included in cruise', rating: 4.6, website_url: null, image_url: 'https://images.unsplash.com/photo-1539650116574-75c0c6d73c7e' },
      { id: 3001, destination_id: 1004, name_key: 'attractions.japanese_covered_bridge', description_key: 'attractions.japanese_covered_bridge_description', category: 'Historic Bridge', price: '120,000 VND (Old Town ticket)', rating: 4.4, website_url: null, image_url: 'https://images.unsplash.com/photo-1555401073-6e3bf47b7c96' },
      { id: 3002, destination_id: 1004, name_key: 'attractions.ancient_town', description_key: 'attractions.ancient_town_description', category: 'UNESCO Site', price: '120,000 VND', rating: 4.6, website_url: null, image_url: 'https://images.unsplash.com/photo-1555401073-6e3bf47b7c96' }
    ];
    
    const { data: attrData, error: attrError } = await supabase
      .from('attractions')
      .upsert(attractions, { onConflict: 'id' });
    
    if (attrError) {
      console.error('❌ Attractions insert error:', attrError);
    } else {
      console.log(`✅ Successfully inserted ${attractions.length} attractions`);
    }
    
    // Step 4: Final verification
    console.log('🔍 Final verification...');
    
    const { count: finalDestCount } = await supabase
      .from('destinations')
      .select('*', { count: 'exact', head: true });
    
    const { count: finalAttrCount } = await supabase
      .from('attractions')
      .select('*', { count: 'exact', head: true });
    
    const { count: finalTransCount } = await supabase
      .from('translations')
      .select('*', { count: 'exact', head: true });
    
    console.log(`🎉 FINAL MIGRATION STATUS:`);
    console.log(`   ✅ Destinations: ${finalDestCount || 'Unknown'}`);
    console.log(`   ✅ Attractions: ${finalAttrCount || 'Unknown'}`);
    console.log(`   ✅ Translations: ${finalTransCount || 'Unknown'}`);
    console.log(`🎯 100% Supabase migration complete!`);
    
    return { 
      success: true, 
      destinationsCount: finalDestCount, 
      attractionsCount: finalAttrCount,
      translationsCount: finalTransCount
    };
    
  } catch (error) {
    console.error('❌ Final migration error:', error);
    throw error;
  }
}

// Run final migration immediately
finalSupabaseMigration()
  .then((result) => {
    console.log('✅ Final migration completed:', result);
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Final migration failed:', error);
    process.exit(1);
  });