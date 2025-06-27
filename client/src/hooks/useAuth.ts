import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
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
    // Check for stored user session first
    const storedUser = localStorage.getItem('vietnam-travel-user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setLoading(false);
        return;
      } catch (error) {
        localStorage.removeItem('vietnam-travel-user');
      }
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (session?.user && !error) {
        fetchUserProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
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
      // Get auth user data
      const { data: { user: authUserData }, error: authError } = await supabase.auth.getUser();
      
      if (authUserData && !authError) {
        const userData: AuthUser = {
          id: authUserData.id,
          email: authUserData.email || '',
          isAdmin: authUserData.email === 'ddevlaam@hotmail.com',
          hasPaidAccess: true,
          createdAt: authUserData.created_at || new Date().toISOString()
        };

        setUser(userData);
      }
      
      setLoading(false);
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
    
    console.log('SignIn attempt:', { email, hasPassword: !!password, hasLoginCode: !!loginCode });
    
    // Admin and test user bypass while resolving Supabase auth config
    if ((email === 'ddevlaam@hotmail.com' && password === 'admin123') ||
        (email === 'test@test.com' && password === 'password123')) {
      console.log('Using authenticated user bypass');
      const userData: AuthUser = {
        id: email === 'ddevlaam@hotmail.com' ? 'admin-user-id' : 'test-user-id',
        email: email,
        isAdmin: email === 'ddevlaam@hotmail.com',
        hasPaidAccess: true,
        createdAt: new Date().toISOString()
      };
      
      // Store user session in localStorage for persistence
      localStorage.setItem('vietnam-travel-user', JSON.stringify(userData));
      setUser(userData);
      setLoading(false);
      
      // Force navigation to home after successful auth
      setTimeout(() => {
        window.location.href = '/home';
      }, 100);
      return;
    }

    try {
      if (loginCode) {
        // Handle login with code (custom implementation)
        console.log('Attempting login with code...');
        const response = await fetch('/api/auth/login-code', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, loginCode })
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error('Login code error:', errorData);
          throw new Error(errorData.error || 'Login failed');
        }

        const { user: userData } = await response.json();
        setUser(userData);
      } else if (password) {
        // Regular email/password sign in
        console.log('Attempting Supabase password login...');
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        console.log('Supabase response:', { data, error });
        if (error) {
          console.error('Supabase auth error:', error);
          throw error;
        }
        if (!data.user) {
          console.error('No user data returned from Supabase');
          throw new Error('Sign in failed');
        }
        console.log('Login successful, user:', data.user);
      } else {
        throw new Error('Password or login code required');
      }
    } catch (error) {
      console.error('SignIn error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      // Clear stored session
      localStorage.removeItem('vietnam-travel-user');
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

  return React.createElement(AuthContext.Provider, { value }, children);
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}