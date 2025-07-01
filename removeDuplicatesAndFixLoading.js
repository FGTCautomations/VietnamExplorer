import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function removeDuplicatesAndFixLoading() {
  console.log('🔧 Removing duplicates and fixing translation loading...');
  
  // Step 1: Get ALL translations with pagination
  console.log('📥 Loading ALL translations from database...');
  
  let allTranslations = [];
  let from = 0;
  const limit = 1000;
  
  while (true) {
    const { data: batch, error } = await supabase
      .from('translations')
      .select('id, key, lang, value')
      .order('id')
      .range(from, from + limit - 1);
      
    if (error) {
      console.log('❌ Error loading translations:', error);
      break;
    }
    
    if (!batch || batch.length === 0) {
      break;
    }
    
    allTranslations = allTranslations.concat(batch);
    console.log(`📥 Loaded ${allTranslations.length} translations so far...`);
    
    if (batch.length < limit) {
      break; // Last batch
    }
    
    from += limit;
  }
  
  console.log(`✅ Total translations loaded: ${allTranslations.length}`);
  
  // Step 2: Find and remove duplicates
  const uniqueTranslations = new Map();
  const duplicatesToRemove = [];
  
  allTranslations.forEach(translation => {
    const uniqueKey = `${translation.key}_${translation.lang}`;
    
    if (uniqueTranslations.has(uniqueKey)) {
      // Keep the first one, mark subsequent ones for deletion
      duplicatesToRemove.push(translation.id);
      console.log(`🔍 Duplicate found: ${uniqueKey} (ID: ${translation.id})`);
    } else {
      uniqueTranslations.set(uniqueKey, translation);
    }
  });
  
  console.log(`📊 Found ${duplicatesToRemove.length} duplicates to remove`);
  
  // Step 3: Remove duplicates in batches
  if (duplicatesToRemove.length > 0) {
    console.log('🗑️ Removing duplicate translations...');
    
    const batchSize = 100;
    let removedCount = 0;
    
    for (let i = 0; i < duplicatesToRemove.length; i += batchSize) {
      const batch = duplicatesToRemove.slice(i, i + batchSize);
      
      try {
        const { error } = await supabase
          .from('translations')
          .delete()
          .in('id', batch);
          
        if (error) {
          console.log(`❌ Error removing batch: ${error.message}`);
        } else {
          removedCount += batch.length;
          console.log(`✅ Removed ${removedCount}/${duplicatesToRemove.length} duplicates`);
        }
        
        // Brief pause between batches
        await new Promise(resolve => setTimeout(resolve, 100));
        
      } catch (err) {
        console.log(`❌ Exception removing batch: ${err.message}`);
      }
    }
    
    console.log(`🎉 Duplicate removal complete! Removed ${removedCount} duplicates`);
  }
  
  // Step 4: Verify final counts
  const { count: finalTotal } = await supabase
    .from('translations')
    .select('*', { count: 'exact' });
    
  const { count: finalAttractions } = await supabase
    .from('translations')
    .select('*', { count: 'exact' })
    .like('key', 'attractions.%');
    
  console.log(`📊 Final counts after cleanup:`);
  console.log(`   Total translations: ${finalTotal}`);
  console.log(`   Attraction translations: ${finalAttractions}`);
  
  // Step 5: Test loading all translations by language
  console.log('\n🧪 Testing complete translation loading...');
  
  const languages = ['en', 'vi', 'zh', 'es', 'fr'];
  
  for (const lang of languages) {
    let langTranslations = [];
    let from = 0;
    
    while (true) {
      const { data: batch, error } = await supabase
        .from('translations')
        .select('key, value')
        .eq('lang', lang)
        .order('key')
        .range(from, from + limit - 1);
        
      if (error || !batch || batch.length === 0) {
        break;
      }
      
      langTranslations = langTranslations.concat(batch);
      
      if (batch.length < limit) {
        break;
      }
      
      from += limit;
    }
    
    const attractionCount = langTranslations.filter(t => t.key.startsWith('attractions.')).length;
    console.log(`   ${lang}: ${langTranslations.length} total (${attractionCount} attractions)`);
  }
  
  console.log('\n✅ Translation cleanup and verification complete!');
  console.log('🔄 Restart the server to load all cleaned translations');
}

removeDuplicatesAndFixLoading().catch(console.error);