// Quick script to create a test user in Supabase
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wakwpailldteitdgxina.supabase.co';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndhcndwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczNTIwNjY3NiwiZXhwIjoyMDUwNzgyNjc2fQ.SgKJBQ6vJWG0qk1JI2hHvS0DlF3HEMgmwSQlf3Kh2xw';

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function createTestUser() {
  try {
    console.log('Creating test user...');
    
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: 'test@test.com',
      password: 'password123',
      email_confirm: true
    });

    if (error) {
      console.error('Error creating user:', error);
      return;
    }

    console.log('Test user created successfully!');
    console.log('Email: test@test.com');
    console.log('Password: password123');
    console.log('User ID:', data.user.id);
  } catch (error) {
    console.error('Script error:', error);
  }
}

createTestUser();