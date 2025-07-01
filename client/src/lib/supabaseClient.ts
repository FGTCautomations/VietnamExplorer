import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://wakwpailldteitdgxina.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indha3dwYWlsbGR0ZWl0ZGd4aW5hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTA5MTE3MDIsImV4cCI6MjA2NjQ4NzcwMn0.uc08woE2PMvYs4cPWEfPQ9dJbqyiFkv46Vv9XkBp0-w';

if (!supabaseAnonKey) {
  console.warn('Supabase configuration not found, using fallback auth');
}

export const supabase = supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false
  },
  global: {
    headers: {
      'Access-Control-Allow-Origin': '*'
    }
  }
}) : null;

console.log('Supabase client initialized:', {
  url: supabaseUrl,
  hasKey: !!supabaseAnonKey,
  client: !!supabase
});

export interface AuthUser {
  id: string;
  email: string;
  isAdmin: boolean;
  hasPaidAccess: boolean;
  stripeCustomerId?: string;
  stripePaymentIntentId?: string;
  createdAt: Date;
}