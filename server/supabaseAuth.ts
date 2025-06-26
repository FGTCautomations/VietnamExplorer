import { createClient } from '@supabase/supabase-js';
import type { RequestHandler } from 'express';

const supabaseUrl = process.env.SUPABASE_URL || process.env.SUPABASE_DATABASE_URL?.replace('postgresql://', '').split('@')[1]?.split('/')[0] 
  ? `https://${process.env.SUPABASE_DATABASE_URL.replace('postgresql://', '').split('@')[1].split('/')[0].split('.')[0]}.supabase.co`
  : 'https://wakwpailldteitdgxina.supabase.co';

const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseServiceKey) {
  throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable');
}

// Admin client with service role for user management
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Client for public operations
export const supabase = createClient(
  supabaseUrl, 
  process.env.SUPABASE_ANON_KEY || supabaseServiceKey
);

export interface AuthUser {
  id: string;
  email: string;
  isAdmin: boolean;
  hasPaidAccess: boolean;
  stripeCustomerId?: string;
  stripePaymentIntentId?: string;
  loginCode?: string;
  loginCodeExpiry?: Date;
  createdAt: Date;
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    // Get user profile from our database
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('user_profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError && profileError.code !== 'PGRST116') {
      console.error('Error fetching user profile:', profileError);
      return res.status(500).json({ message: 'Database error' });
    }

    req.user = {
      id: user.id,
      email: user.email || '',
      isAdmin: profile?.is_admin || false,
      hasPaidAccess: profile?.has_paid_access || false,
      stripeCustomerId: profile?.stripe_customer_id,
      stripePaymentIntentId: profile?.stripe_payment_intent_id,
      createdAt: new Date(user.created_at)
    };

    next();
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(401).json({ message: 'Authentication failed' });
  }
};

export const requireAdmin: RequestHandler = async (req, res, next) => {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

export const requirePaidAccess: RequestHandler = async (req, res, next) => {
  if (!req.user?.hasPaidAccess && !req.user?.isAdmin) {
    return res.status(402).json({ message: 'Paid access required' });
  }
  next();
};