import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';
const supabase = createClient(supabaseUrl, supabaseKey);

async function cleanupTest123Duplicates() {
  try {
    console.log('🔍 Finding all test123 destinations...');
    
    // Get all test123 destinations
    const { data: allTest123, error: fetchError } = await supabase
      .from('destinations')
      .select('*')
      .eq('slug', 'test123');
    
    if (fetchError) {
      console.error('❌ Error fetching test123 destinations:', fetchError);
      return;
    }
    
    console.log(`📋 Found ${allTest123.length} test123 destinations:`, allTest123);
    
    if (allTest123.length <= 1) {
      console.log('✅ No duplicates found, nothing to clean up');
      return;
    }
    
    // Find the one with proper ID (2000) and remove the others
    const goodRecord = allTest123.find(dest => dest.id === 2000);
    const badRecords = allTest123.filter(dest => dest.id !== 2000);
    
    console.log('✅ Good record (keeping):', goodRecord);
    console.log('❌ Bad records (deleting):', badRecords);
    
    // Try to delete bad records by their primary key
    for (const badRecord of badRecords) {
      if (badRecord.id) {
        const { error } = await supabase
          .from('destinations')
          .delete()
          .eq('id', badRecord.id);
        
        if (error) {
          console.log(`⚠️ Could not delete record with id ${badRecord.id}:`, error.message);
        } else {
          console.log(`✅ Deleted record with id ${badRecord.id}`);
        }
      } else {
        console.log(`⚠️ Cannot delete record with null id:`, badRecord);
      }
    }
    
    // Verify cleanup
    const { data: finalCheck, error: finalError } = await supabase
      .from('destinations')
      .select('*')
      .eq('slug', 'test123');
    
    if (finalError) {
      console.error('❌ Error in final check:', finalError);
      return;
    }
    
    console.log(`🎯 Final result: ${finalCheck.length} test123 destinations remaining:`, finalCheck);
    
  } catch (error) {
    console.error('❌ Script error:', error);
  }
}

cleanupTest123Duplicates();