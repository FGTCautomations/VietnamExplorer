import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1MDkxMTcwMiwiZXhwIjoyMDY2NDg3NzAyfQ.6nycQ7gIiGM9ZX2JyDZRWhr5bki7uVjsgcCQDf8kQbg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSchema() {
  try {
    console.log('🔍 Checking what tables exist...');
    
    // Check system tables to see what actually exists
    const { data, error } = await supabase
      .from('information_schema.tables')
      .select('table_name')
      .eq('table_schema', 'public');
      
    if (error) {
      console.log('Schema check failed, trying different approach...');
      
      // Try listing all available tables by attempting to access known ones
      const tables = ['destinations', 'attractions', 'restaurants', 'festivals', 'users', 'translations'];
      
      for (const table of tables) {
        try {
          const { data: tableData, error: tableError } = await supabase
            .from(table)
            .select('*')
            .limit(1);
            
          if (!tableError) {
            console.log(`✅ Table "${table}" exists with ${tableData?.length || 0} records`);
          } else {
            console.log(`❌ Table "${table}" does not exist:`, tableError.code);
          }
        } catch (err) {
          console.log(`❌ Error accessing "${table}":`, err.message);
        }
      }
    } else {
      console.log('📋 Existing tables:', data?.map(t => t.table_name));
    }
    
  } catch (err) {
    console.error('❌ Schema check error:', err);
  }
}

checkSchema();