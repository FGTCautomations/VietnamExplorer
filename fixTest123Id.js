import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';
const supabase = createClient(supabaseUrl, supabaseKey);

async function fixTest123Id() {
  try {
    console.log('🔧 Fixing test123 destination ID...');
    
    // Update test123 destination to have a proper ID
    const { data, error } = await supabase
      .from('destinations')
      .update({ id: 2000 })  // Use ID 2000 to avoid conflicts
      .eq('slug', 'test123')
      .select();
    
    if (error) {
      console.error('❌ Error updating test123:', error);
      return;
    }
    
    console.log('✅ Successfully updated test123 destination:', data);
    
    // Verify the update
    const { data: verifyData, error: verifyError } = await supabase
      .from('destinations')
      .select('*')
      .eq('slug', 'test123')
      .single();
    
    if (verifyError) {
      console.error('❌ Error verifying test123:', verifyError);
      return;
    }
    
    console.log('🎯 Verified test123 destination:', verifyData);
    
  } catch (error) {
    console.error('❌ Script error:', error);
  }
}

fixTest123Id();