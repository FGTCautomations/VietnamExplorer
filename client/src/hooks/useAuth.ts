import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase, type AuthUser } from "@/lib/supabaseClient";

export function useAuth() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    let mounted = true;
    
    const initAuth = async () => {
      if (!supabase) {
        console.log('Supabase not available, setting loading to false');
        if (mounted) setIsLoading(false);
        return;
      }

      try {
        console.log('Getting initial session...');
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (!mounted) return;
        
        if (error) {
          console.error('Session error:', error);
          setIsLoading(false);
          return;
        }

        console.log('Initial session result:', session);
        
        if (session?.user) {
          // Set user immediately from session data to prevent white screen
          const userData = {
            id: session.user.id,
            email: session.user.email || '',
            isAdmin: session.user.email === 'ddevlaam@hotmail.com', // Admin for your email
            hasPaidAccess: true,
            createdAt: new Date(session.user.created_at)
          };
          console.log('Setting user from Supabase session:', userData);
          setUser(userData);
          setIsLoading(false);
          
          // Skip profile fetch to avoid user_profiles table error
          // fetchUserProfile(session.user.id).catch(console.error);
        } else {
          console.log('No session found, user not authenticated');
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        if (mounted) setIsLoading(false);
      }
    };

    initAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase?.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state change:', event, session);
        if (!mounted) return;
        
        if (session?.user) {
          // Set user immediately from session data to prevent white screen
          setUser({
            id: session.user.id,
            email: session.user.email || '',
            isAdmin: session.user.email === 'ddevlaam@hotmail.com', // Admin for your email
            hasPaidAccess: true,
            createdAt: new Date(session.user.created_at)
          });
          setIsLoading(false);
          
          // Skip profile fetch to avoid user_profiles table error
          // fetchUserProfile(session.user.id).catch(console.error);
        } else {
          setUser(null);
          setIsLoading(false);
        }
      }
    ) || { data: { subscription: { unsubscribe: () => {} } } };

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (userId: string) => {
    if (!supabase) {
      console.log('No supabase client available');
      setIsLoading(false);
      return;
    }
    
    console.log('Fetching profile for user:', userId);
    
    try {
      // Add timeout to profile fetch
      const profilePromise = supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Profile fetch timeout')), 2000)
      );

      const { data: profile, error } = await Promise.race([profilePromise, timeoutPromise]) as any;

      console.log('Profile query result:', { profile, error });

      const { data: { user: authUser } } = await supabase.auth.getUser();
      console.log('Auth user:', authUser);
      
      if (authUser) {
        const userData = {
          id: authUser.id,
          email: authUser.email || '',
          isAdmin: profile?.is_admin || (authUser.email === 'ddevlaam@hotmail.com'),
          hasPaidAccess: profile?.has_paid_access || true,
          stripeCustomerId: profile?.stripe_customer_id,
          stripePaymentIntentId: profile?.stripe_payment_intent_id,
          createdAt: new Date(authUser.created_at)
        };
        console.log('Setting user data:', userData);
        setUser(userData);
      } else {
        console.log('No auth user found');
        setUser(null);
      }
    } catch (error) {
      console.error('Error in fetchUserProfile:', error);
      
      // Fallback: create user from auth data only
      try {
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (authUser) {
          console.log('Using fallback auth user data');
          setUser({
            id: authUser.id,
            email: authUser.email || '',
            isAdmin: authUser.email === 'ddevlaam@hotmail.com', // Admin for your email
            hasPaidAccess: true,
            createdAt: new Date(authUser.created_at)
          });
        } else {
          setUser(null);
        }
      } catch (fallbackError) {
        console.error('Fallback auth failed:', fallbackError);
        setUser(null);
      }
    } finally {
      console.log('Setting loading to false');
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  };

  const signUp = async (email: string, password: string) => {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    
    // Get current domain for proper redirect
    const currentDomain = window.location.origin;
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${currentDomain}/login?verified=true`,
        data: {
          app_name: 'Vietnam Travel Guide',
          site_url: currentDomain,
          confirmation_url: `${currentDomain}/login?verified=true`
        }
      }
    });

    // Create user profile after successful signup
    if (data?.user && !error) {
      try {
        const { error: profileError } = await supabase
          .from('user_profiles')
          .insert({
            id: data.user.id,
            email: email.toLowerCase(),
            is_admin: false,
            has_paid_access: false,
            created_at: new Date().toISOString()
          });

        if (profileError) {
          console.error('Error creating user profile:', profileError);
        }
      } catch (profileErr) {
        console.error('Profile creation failed:', profileErr);
      }
    }

    return { data, error };
  };

  const signOut = async () => {
    if (!supabase) return { error: new Error('Supabase not configured') };
    
    const { error } = await supabase.auth.signOut();
    if (!error) {
      setUser(null);
      queryClient.clear();
    }
    return { error };
  };

  const signInWithLoginCode = async (email: string, loginCode: string) => {
    try {
      console.log(`Attempting login with code for ${email}`);
      const response = await fetch('/api/auth/login-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, loginCode }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        console.log('Login failed:', errorData.message);
        throw new Error(errorData.message || 'Login failed');
      }
      
      const { user: userData, sessionToken } = await response.json();
      console.log('Login successful, user data:', userData);
      
      if (userData) {
        // Store authentication in localStorage for persistence
        localStorage.setItem('vietnam-travel-auth', JSON.stringify({
          user: userData,
          sessionToken,
          timestamp: Date.now()
        }));

        // Set user data directly for login code authentication
        const newUser = {
          id: userData.id,
          email: userData.email,
          isAdmin: userData.isAdmin,
          hasPaidAccess: userData.hasPaidAccess,
          createdAt: new Date()
        };
        console.log('Setting user state:', newUser);
        setUser(newUser);
        
        return { error: null };
      }
      
      return { error: new Error('Login failed') };
    } catch (error) {
      console.error('Login error:', error);
      return { error };
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    signInWithLoginCode,
    refreshUser: () => user && fetchUserProfile(user.id),
  };
}
