import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  // ⚠️ PROTECTED FUNCTION - DO NOT MODIFY OR ADD ASYNC OPERATIONS
  // This is a Supabase auth state change listener that must remain synchronous
  const handleAuthStateChange = (event, session) => {
    // SYNC OPERATIONS ONLY - NO ASYNC/AWAIT ALLOWED
    if (session?.user) {
      setUser(session?.user);
      // Load profile after user is set
      loadUserProfile(session?.user?.id);
    } else {
      setUser(null);
      setProfile(null);
    }
    setLoading(false);
  };

  const loadUserProfile = async (userId) => {
    try {
      const { data, error } = await supabase?.from("user_profiles")?.select("*")?.eq("id", userId)?.single();

      if (error && error?.code !== 'PGRST116') {
        console.error("Error loading profile:", error);
        return;
      }

      setProfile(data);
    } catch (error) {
      console.error("Profile loading error:", error);
    }
  };

  useEffect(() => {
    // Get initial session - Use Promise chain
    supabase?.auth?.getSession()?.then(({ data: { session } }) => {
        if (session?.user) {
          setUser(session?.user);
          loadUserProfile(session?.user?.id);
        }
        setLoading(false);
      })?.catch((error) => {
        console.error("Session error:", error);
        setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase?.auth?.onAuthStateChange(handleAuthStateChange);

    return () => subscription?.unsubscribe();
  }, []);

  // Auth methods
  const signIn = async (email, password) => {
    const { data, error } = await supabase?.auth?.signInWithPassword({
      email,
      password,
    });
    return { data, error };
  };

  const signUp = async (email, password, metadata = {}) => {
    const { data, error } = await supabase?.auth?.signUp({
      email,
      password,
      options: {
        data: metadata,
      },
    });
    return { data, error };
  };

  const signOut = async () => {
    const { error } = await supabase?.auth?.signOut();
    return { error };
  };

  const updateProfile = async (updates) => {
    if (!user?.id) return { error: "No user logged in" };

    try {
      const { data, error } = await supabase?.from("user_profiles")?.upsert({
          id: user?.id,
          email: user?.email,
          ...updates,
          updated_at: new Date()?.toISOString(),
        })?.select()?.single();

      if (error) throw error;

      setProfile(data);
      return { data, error: null };
    } catch (error) {
      console.error("Error updating profile:", error);
      return { data: null, error };
    }
  };

  const value = {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};