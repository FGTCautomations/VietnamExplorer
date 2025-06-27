import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase, type AuthUser } from "@/lib/supabaseClient";

export function useAuth() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setIsLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          await fetchUserProfile(session.user.id);
        } else {
          setUser(null);
          setIsLoading(false);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserProfile = async (userId: string) => {
    if (!supabase) return;
    
    try {
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching user profile:', error);
        setUser(null);
        setIsLoading(false);
        return;
      }

      const { data: { user: authUser } } = await supabase.auth.getUser();
      
      if (authUser) {
        setUser({
          id: authUser.id,
          email: authUser.email || '',
          isAdmin: profile?.is_admin || false,
          hasPaidAccess: profile?.has_paid_access || false,
          stripeCustomerId: profile?.stripe_customer_id,
          stripePaymentIntentId: profile?.stripe_payment_intent_id,
          createdAt: new Date(authUser.created_at)
        });
      }
    } catch (error) {
      console.error('Error in fetchUserProfile:', error);
      setUser(null);
    } finally {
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
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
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
      const response = await fetch('/api/auth/login-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, loginCode }),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }
      
      const { user: userData } = await response.json();
      
      if (userData) {
        // Set user data directly for login code authentication
        setUser({
          id: userData.id,
          email: userData.email,
          isAdmin: userData.isAdmin,
          hasPaidAccess: userData.hasPaidAccess,
          createdAt: new Date()
        });
        return { error: null };
      }
      
      return { error: new Error('Login failed') };
    } catch (error) {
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
