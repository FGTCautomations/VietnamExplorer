import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Essential destination translations in smaller batches
const batchTranslations = [
  { key: 'destinations.hanoi', lang: 'en', value: 'Hanoi' },
  { key: 'destinations.hanoi', lang: 'vi', value: 'Hà Nội' },
  { key: 'destinations.ha_long_bay', lang: 'en', value: 'Ha Long Bay' },
  { key: 'destinations.ha_long_bay', lang: 'vi', value: 'Vịnh Hạ Long' },
  { key: 'destinations.hoi_an', lang: 'en', value: 'Hoi An' },
  { key: 'destinations.hoi_an', lang: 'vi', value: 'Hội An' },
  { key: 'destinations.sapa', lang: 'en', value: 'Sapa' },
  { key: 'destinations.sapa', lang: 'vi', value: 'Sa Pa' },
  { key: 'destinations.da_nang', lang: 'en', value: 'Da Nang' },
  { key: 'destinations.da_nang', lang: 'vi', value: 'Đà Nẵng' },
  { key: 'destinations.hue', lang: 'en', value: 'Hue' },
  { key: 'destinations.hue', lang: 'vi', value: 'Huế' },
  { key: 'destinations.can_tho', lang: 'en', value: 'Can Tho' },
  { key: 'destinations.can_tho', lang: 'vi', value: 'Cần Thơ' },
  { key: 'destinations.da_lat', lang: 'en', value: 'Da Lat' },
  { key: 'destinations.da_lat', lang: 'vi', value: 'Đà Lạt' },
  { key: 'destinations.nha_trang', lang: 'en', value: 'Nha Trang' },
  { key: 'destinations.nha_trang', lang: 'vi', value: 'Nha Trang' },
  { key: 'destinations.mui_ne', lang: 'en', value: 'Mui Ne' },
  { key: 'destinations.mui_ne', lang: 'vi', value: 'Mũi Né' },
  { key: 'destinations.vung_tau', lang: 'en', value: 'Vung Tau' },
  { key: 'destinations.vung_tau', lang: 'vi', value: 'Vũng Tàu' },
  { key: 'destinations.bien_hoa', lang: 'en', value: 'Bien Hoa' },
  { key: 'destinations.bien_hoa', lang: 'vi', value: 'Biên Hòa' },
  { key: 'destinations.ninh_binh', lang: 'en', value: 'Ninh Binh' },
  { key: 'destinations.ninh_binh', lang: 'vi', value: 'Ninh Bình' },
  { key: 'destinations.cat_ba', lang: 'en', value: 'Cat Ba' },
  { key: 'destinations.cat_ba', lang: 'vi', value: 'Cát Bà' },
  { key: 'destinations.phu_quoc', lang: 'en', value: 'Phu Quoc' },
  { key: 'destinations.phu_quoc', lang: 'vi', value: 'Phú Quốc' }
];

async function addBatchTranslations() {
  console.log('Adding destination name translations in batch...');
  
  let added = 0;
  let errors = 0;
  
  for (const translation of batchTranslations) {
    try {
      const { data, error } = await supabase
        .from('translations')
        .insert(translation);
      
      if (error) {
        console.log(`Error adding ${translation.key} (${translation.lang}):`, error.message);
        errors++;
      } else {
        console.log(`✓ Added: ${translation.key} (${translation.lang})`);
        added++;
      }
      
      // Small delay to avoid overwhelming the database
      await new Promise(resolve => setTimeout(resolve, 50));
    } catch (err) {
      console.log(`Exception adding ${translation.key} (${translation.lang}):`, err.message);
      errors++;
    }
  }
  
  console.log(`\n✅ Successfully added ${added} translations`);
  if (errors > 0) {
    console.log(`⚠️  ${errors} translations had errors`);
  }
  console.log('Destination names should now display properly!');
}

addBatchTranslations().catch(console.error);