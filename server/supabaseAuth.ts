import { createClient } from '@supabase/supabase-js';
import type { RequestHandler } from 'express';

const supabaseUrl = process.env.SUPABASE_URL || (process.env.SUPABASE_DATABASE_URL?.replace('postgresql://', '').split('@')[1]?.split('/')[0] 
  ? `https://${process.env.SUPABASE_DATABASE_URL?.replace('postgresql://', '').split('@')[1].split('/')[0].split('.')[0]}.supabase.co`
  : 'https://wakwpailldteitdgxina.supabase.co');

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

// Extend Express Request interface to include user properties
declare global {
  namespace Express {
    interface User {
      id?: string;
      email?: string;
      isAdmin?: boolean;
      hasPaidAccess?: boolean;
      stripeCustomerId?: string;
      stripePaymentIntentId?: string;
      loginCode?: string;
      loginCodeExpiry?: Date;
      createdAt?: Date;
    }
  }
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];
    
    // Use supabaseAdmin with proper JWT verification
    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // Fallback authentication with admin email hardcoded for reliability
    let userProfile;
    try {
      const { storage } = await import('./storage');
      userProfile = await storage.getUser(user.id);
    } catch (error) {
      console.log('Database connection failed, using fallback authentication');
      userProfile = null;
    }

    // Hardcoded admin access for specific email to bypass database issues
    const isAdminEmail = user.email === 'ddevlaam@hotmail.com';

    req.user = {
      id: user.id,
      email: user.email || '',
      isAdmin: userProfile?.isAdmin || isAdminEmail,
      hasPaidAccess: userProfile?.hasPaidAccess || isAdminEmail,
      stripeCustomerId: userProfile?.stripeCustomerId ?? undefined,
      stripePaymentIntentId: userProfile?.stripePaymentIntentId ?? undefined,
      createdAt: userProfile?.createdAt || new Date(user.created_at)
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