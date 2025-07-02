import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indhd3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTk0MDQ2NDQsImV4cCI6MjAzNDk4MDY0NH0.YSNSyqmFkjOBZoKD7dVLDhQOAI-8VhAOQ_ZG9XO8vbE';

const supabase = createClient(supabaseUrl, supabaseKey);

async function fixAttractionNameKeys() {
  console.log('🔧 Starting attraction name_key cleanup...');
  
  try {
    // Get all attractions with corrupted name_key fields
    const { data: attractions, error } = await supabase
      .from('attractions')
      .select('*')
      .order('id');
    
    if (error) {
      console.error('❌ Error fetching attractions:', error);
      return;
    }
    
    console.log(`📊 Found ${attractions.length} attractions to examine`);
    
    let fixedCount = 0;
    
    for (const attraction of attractions) {
      const nameKey = attraction.name_key;
      
      // Check if name_key contains timestamp corruption
      if (nameKey && (nameKey.includes('_google_') || nameKey.includes('Google'))) {
        console.log(`🔍 Found corrupted name_key: ${nameKey}`);
        
        // Extract clean name from corrupted name_key
        let cleanNameKey = nameKey;
        
        // Remove timestamp patterns like "_google_1751438496141_6"
        cleanNameKey = cleanNameKey.replace(/_google_\d+_\d+/g, '');
        cleanNameKey = cleanNameKey.replace(/Google \d+/g, '');
        cleanNameKey = cleanNameKey.replace(/ - Price varies/g, '');
        cleanNameKey = cleanNameKey.replace(/ \d+ - Price varies/g, '');
        
        // Clean up common patterns
        cleanNameKey = cleanNameKey.trim();
        
        // Convert to proper attraction key format
        if (!cleanNameKey.startsWith('attractions.')) {
          // Convert spaces to underscores and make lowercase
          const keyName = cleanNameKey
            .toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .replace(/\s+/g, '_')
            .replace(/^_+|_+$/g, '');
          
          cleanNameKey = `attractions.${keyName}`;
        }
        
        console.log(`✅ Cleaning: ${nameKey} → ${cleanNameKey}`);
        
        // Update the attraction with clean name_key
        const { error: updateError } = await supabase
          .from('attractions')
          .update({ name_key: cleanNameKey })
          .eq('id', attraction.id);
        
        if (updateError) {
          console.error(`❌ Error updating attraction ${attraction.id}:`, updateError);
        } else {
          fixedCount++;
        }
      }
    }
    
    console.log(`\n🎉 Cleanup complete! Fixed ${fixedCount} corrupted attraction name_key fields.`);
    
  } catch (error) {
    console.error('❌ Script error:', error);
  }
}

// Run the cleanup
fixAttractionNameKeys();