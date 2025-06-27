import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabaseClient';

interface AuthUser {
  id: string;
  email: string;
  isAdmin: boolean;
  hasPaidAccess: boolean;
  createdAt: string;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<void>;
  signIn: (email: string, password?: string, loginCode?: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('Getting initial session...');
    
    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      console.log('Initial session result:', { session, error });
      if (session?.user && !error) {
        fetchUserProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth state change:', event, session);
      
      if (session?.user) {
        await fetchUserProfile(session.user.id);
      } else {
        setUser(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserProfile = async (userId: string) => {
    try {
      console.log('Fetching profile for user:', userId);
      
      // Try to get user profile from custom table
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      console.log('Profile query result:', { profile, error });

      // If profile doesn't exist in custom table, use auth user data
      const authUser = supabase.auth.getUser();
      
      authUser.then(({ data: { user: authUserData }, error: authError }) => {
        console.log('Auth user:', authUserData);
        
        if (authUserData && !authError) {
          const userData: AuthUser = {
            id: authUserData.id,
            email: authUserData.email || '',
            isAdmin: authUserData.email === 'ddevlaam@hotmail.com', // Admin check
            hasPaidAccess: true, // Default to true for now
            createdAt: authUserData.created_at || new Date().toISOString()
          };

          console.log('Setting user data:', userData);
          setUser(userData);
        }
        
        console.log('Setting loading to false');
        setLoading(false);
      });

    } catch (error) {
      console.error('Error fetching user profile:', error);
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) throw error;

      if (data.user && !data.user.email_confirmed_at) {
        throw new Error('Please check your email and click the confirmation link before signing in.');
      }
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password?: string, loginCode?: string) => {
    setLoading(true);
    try {
      if (loginCode) {
        // Handle login with code (custom implementation)
        const response = await fetch('/api/auth/login-code', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, loginCode })
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Login failed');
        }

        const { user: userData } = await response.json();
        setUser(userData);
      } else if (password) {
        // Regular email/password sign in
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        if (!data.user) throw new Error('Sign in failed');
      } else {
        throw new Error('Password or login code required');
      }
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    signUp,
    signIn,
    signOut
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}