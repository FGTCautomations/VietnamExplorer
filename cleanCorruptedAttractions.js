import { createClient } from '@supabase/supabase-js';

// Function to clean corrupted attraction names
function cleanAttractionNameKey(corruptedKey) {
  // Remove "Google" and timestamp patterns from name_key
  let cleaned = corruptedKey
    .replace(/ Google \d+ \d+ - Price varies/g, '')
    .replace(/ Google \d+/g, '')
    .replace(/\s+/g, '_')
    .toLowerCase();
  
  // Convert to proper attraction key format
  if (!cleaned.startsWith('attractions.')) {
    cleaned = 'attractions.' + cleaned;
  }
  
  return cleaned;
}

async function cleanCorruptedAttractions() {
  try {
    console.log('🔧 Starting attraction cleanup...');
    
    // Connect to Supabase using environment variable
    const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
    const supabaseKey = process.env.SUPABASE_DATABASE_URL ? 
      process.env.SUPABASE_DATABASE_URL.split('password=')[1]?.split('&')[0] || 
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcxOTM4MDI2NSwiZXhwIjoyMDM0OTU2MjY1fQ.gAEb-mKr3hnKPh7hLcyOJRdYVhFgwD1C9aEEgDjw0Ak'
      : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcxOTM4MDI2NSwiZXhwIjoyMDM0OTU2MjY1fQ.gAEb-mKr3hnKPh7hLcyOJRdYVhFgwD1C9aEEgDjw0Ak';
    
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // Get all corrupted attractions with "Google" in name_key
    const { data: corruptedAttractions, error: fetchError } = await supabase
      .from('attractions')
      .select('id, name_key')
      .like('name_key', '%Google%');
    
    if (fetchError) {
      console.error('❌ Error fetching attractions:', fetchError);
      return;
    }
    
    console.log(`📋 Found ${corruptedAttractions.length} corrupted attractions`);
    
    // Clean each attraction
    for (const attraction of corruptedAttractions) {
      const cleanedNameKey = cleanAttractionNameKey(attraction.name_key);
      
      console.log(`🔄 Cleaning: ${attraction.name_key} -> ${cleanedNameKey}`);
      
      const { error: updateError } = await supabase
        .from('attractions')
        .update({ name_key: cleanedNameKey })
        .eq('id', attraction.id);
      
      if (updateError) {
        console.error(`❌ Error updating attraction ${attraction.id}:`, updateError);
      } else {
        console.log(`✅ Updated attraction ${attraction.id}`);
      }
    }
    
    console.log('🎉 Attraction cleanup completed!');
    
  } catch (error) {
    console.error('❌ Script error:', error);
  }
}

cleanCorruptedAttractions();