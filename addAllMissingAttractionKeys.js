import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

// Get all missing attraction keys from the database
async function getAllMissingAttractionKeys() {
  console.log('🔍 Fetching all attractions from database to identify missing keys...');
  
  // Get all attractions
  const { data: attractions, error: attractionsError } = await supabase
    .from('attractions')
    .select('name_key, description_key, category')
    .order('id');

  if (attractionsError) {
    console.error('Error fetching attractions:', attractionsError);
    return [];
  }

  // Get existing translation keys
  const { data: existingTranslations, error: translationsError } = await supabase
    .from('translations')
    .select('key')
    .eq('lang', 'en')
    .like('key', 'attractions.%');

  if (translationsError) {
    console.error('Error fetching existing translations:', translationsError);
    return [];
  }

  const existingKeys = new Set(existingTranslations.map(t => t.key));
  console.log(`📊 Found ${attractions.length} attractions and ${existingKeys.size} existing attraction translation keys`);

  // Find missing keys
  const missingKeys = new Set();
  attractions.forEach(attraction => {
    if (attraction.name_key && !existingKeys.has(attraction.name_key)) {
      missingKeys.add(attraction.name_key);
    }
    if (attraction.description_key && !existingKeys.has(attraction.description_key)) {
      missingKeys.add(attraction.description_key);
    }
  });

  console.log(`❌ Found ${missingKeys.size} missing attraction translation keys`);
  return Array.from(missingKeys);
}

// Generate reasonable translations for attraction keys based on patterns
function generateAttractionTranslation(key, lang) {
  // Extract the attraction name from the key
  const keyParts = key.split('.');
  if (keyParts.length < 2) return key;
  
  const attractionKey = keyParts[1];
  const isDescription = key.includes('_description');
  
  // Convert snake_case to readable text
  let baseName = attractionKey
    .replace(/_description$/, '')
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  if (isDescription) {
    // Generate description based on language
    switch (lang) {
      case 'en':
        return `A popular attraction in Vietnam featuring ${baseName.toLowerCase()} with cultural and historical significance`;
      case 'vi':
        return `Một điểm tham quan phổ biến ở Việt Nam có ${baseName.toLowerCase()} với ý nghĩa văn hóa và lịch sử`;
      case 'zh':
        return `越南受欢迎的景点，具有文化和历史意义的${baseName}`;
      case 'es':
        return `Una atracción popular en Vietnam con ${baseName.toLowerCase()} de importancia cultural e histórica`;
      case 'fr':
        return `Une attraction populaire au Vietnam présentant ${baseName.toLowerCase()} avec une importance culturelle et historique`;
      default:
        return baseName;
    }
  } else {
    // Generate name based on language and common Vietnamese place names
    const vietnameseTranslations = {
      'war_remnants_museum': { vi: 'Bảo tàng Chứng tích Chiến tranh', zh: '战争遗迹博物馆' },
      'ben_thanh_market': { vi: 'Chợ Bến Thành', zh: '边青市场' },
      'independence_palace': { vi: 'Dinh Độc Lập', zh: '独立宫' },
      'cu_chi_tunnels': { vi: 'Địa đạo Củ Chi', zh: '古芝地道' },
      'notre_dame_cathedral': { vi: 'Nhà thờ Đức Bà', zh: '圣母大教堂' },
      'jade_emperor_pagoda': { vi: 'Chùa Ngọc Hoàng', zh: '玉皇庙' },
      'temple_of_literature': { vi: 'Văn Miếu', zh: '文庙' },
      'old_quarter': { vi: 'Phố cổ', zh: '老城区' },
      'hoan_kiem_lake': { vi: 'Hồ Hoàn Kiếm', zh: '还剑湖' },
      'ho_chi_minh_mausoleum': { vi: 'Lăng Chủ tịch Hồ Chí Minh', zh: '胡志明纪念堂' },
      'one_pillar_pagoda': { vi: 'Chùa Một Cột', zh: '一柱庙' },
      'ha_long_bay': { vi: 'Vịnh Hạ Long', zh: '下龙湾' },
      'japanese_covered_bridge': { vi: 'Chùa Cầu', zh: '日本廊桥' },
      'ancient_town': { vi: 'Phố cổ', zh: '古镇' }
    };

    if (lang === 'vi' && vietnameseTranslations[attractionKey]) {
      return vietnameseTranslations[attractionKey].vi;
    }
    if (lang === 'zh' && vietnameseTranslations[attractionKey]) {
      return vietnameseTranslations[attractionKey].zh;
    }
    
    // For other languages or unknown attractions, use title case
    switch (lang) {
      case 'es':
        return baseName; // Spanish uses similar structure
      case 'fr':
        return baseName; // French uses similar structure
      default:
        return baseName;
    }
  }
}

async function addMissingAttractionTranslations() {
  const missingKeys = await getAllMissingAttractionKeys();
  
  if (missingKeys.length === 0) {
    console.log('✅ No missing attraction translation keys found!');
    return;
  }

  console.log('🔄 Adding missing attraction translation keys...');
  
  let successCount = 0;
  let errorCount = 0;
  
  // Process each missing key
  for (const key of missingKeys) {
    const languages = ['en', 'vi', 'zh', 'es', 'fr'];
    
    for (const lang of languages) {
      try {
        const value = generateAttractionTranslation(key, lang);
        
        const { data, error } = await supabase
          .from('translations')
          .insert({
            key: key,
            lang: lang,
            value: value
          });
        
        if (error) {
          console.log(`❌ Error adding ${key} (${lang}): ${error.message}`);
          errorCount++;
        } else {
          console.log(`✅ Added: ${key} (${lang}) = "${value}"`);
          successCount++;
        }
        
        // Small delay to avoid overwhelming the database
        await new Promise(resolve => setTimeout(resolve, 30));
        
      } catch (err) {
        console.log(`❌ Exception adding ${key} (${lang}): ${err.message}`);
        errorCount++;
      }
    }
  }
  
  console.log(`\n🎉 Missing attraction translation addition complete!`);
  console.log(`✅ Successfully added: ${successCount} translations`);
  console.log(`❌ Errors: ${errorCount} translations`);
  console.log(`📊 Total missing keys processed: ${missingKeys.length}`);
}

// Run the script
addMissingAttractionTranslations().catch(console.error);