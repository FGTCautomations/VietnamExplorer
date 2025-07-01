import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function findDuplicateTranslations() {
  console.log('🔍 Searching for duplicate translations...');
  
  try {
    // Get all translations from Supabase
    const { data: translations, error } = await supabase
      .from('translations')
      .select('*')
      .order('key', { ascending: true })
      .order('lang', { ascending: true });

    if (error) {
      console.error('Error fetching translations:', error);
      return;
    }

    console.log(`📊 Total translations found: ${translations.length}`);

    // Group by key+lang combination to find duplicates
    const keyLangGroups = new Map();
    
    translations.forEach(translation => {
      const keyLang = `${translation.key}:${translation.lang}`;
      if (!keyLangGroups.has(keyLang)) {
        keyLangGroups.set(keyLang, []);
      }
      keyLangGroups.get(keyLang).push(translation);
    });

    // Find duplicates
    const duplicates = [];
    keyLangGroups.forEach((group, keyLang) => {
      if (group.length > 1) {
        duplicates.push({
          keyLang,
          count: group.length,
          translations: group
        });
      }
    });

    if (duplicates.length === 0) {
      console.log('✅ No duplicate translations found!');
      return;
    }

    console.log(`⚠️  Found ${duplicates.length} duplicate key-language combinations:`);
    
    for (const duplicate of duplicates) {
      console.log(`\n🔄 Duplicate: ${duplicate.keyLang} (${duplicate.count} entries)`);
      duplicate.translations.forEach((trans, index) => {
        console.log(`  ${index + 1}. "${trans.value}" (Created: ${trans.created_at})`);
      });
      
      // Keep the most recent one, mark others for deletion
      const sorted = duplicate.translations.sort((a, b) => 
        new Date(b.created_at) - new Date(a.created_at)
      );
      const toKeep = sorted[0];
      const toDelete = sorted.slice(1);
      
      console.log(`  ✅ Keeping: "${toKeep.value}" (most recent)`);
      console.log(`  🗑️  Will delete ${toDelete.length} older entries`);
    }

    return duplicates;
    
  } catch (err) {
    console.error('Exception finding duplicates:', err);
  }
}

async function removeDuplicates() {
  const duplicates = await findDuplicateTranslations();
  if (!duplicates || duplicates.length === 0) {
    return;
  }

  console.log('\n🗑️  Starting duplicate removal...');
  let removedCount = 0;

  for (const duplicate of duplicates) {
    // Keep the most recent, delete others
    const sorted = duplicate.translations.sort((a, b) => 
      new Date(b.created_at) - new Date(a.created_at)
    );
    const toDelete = sorted.slice(1);

    for (const trans of toDelete) {
      try {
        const { error } = await supabase
          .from('translations')
          .delete()
          .eq('key', trans.key)
          .eq('lang', trans.lang)
          .eq('created_at', trans.created_at);

        if (error) {
          console.log(`❌ Error deleting ${trans.key}:${trans.lang}:`, error.message);
        } else {
          console.log(`✅ Removed duplicate: ${trans.key}:${trans.lang}`);
          removedCount++;
        }
      } catch (err) {
        console.log(`❌ Exception deleting ${trans.key}:${trans.lang}:`, err.message);
      }
    }
  }

  console.log(`\n🎉 Successfully removed ${removedCount} duplicate translations!`);
}

// Run the script
removeDuplicates().catch(console.error);