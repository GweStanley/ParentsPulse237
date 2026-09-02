import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import { supabase } from "../lib/supabase/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(currentUser) {
    if (!currentUser) {
      setProfile(null);
      return null;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", currentUser.id)
      .maybeSingle();

    if (error) {
      console.error("Profile loading error:", error);
      setProfile(null);
      return null;
    }

    setProfile(data || null);
    return data || null;
  }

  async function initializeAuth() {
    const {
      data: { session: currentSession }
    } = await supabase.auth.getSession();

    setSession(currentSession || null);
    setUser(currentSession?.user || null);

    if (currentSession?.user) {
      await loadProfile(currentSession.user);
    }

    setLoading(false);
  }

  useEffect(() => {
    initializeAuth();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange(
      (_event, currentSession) => {
        setSession(currentSession || null);
        setUser(currentSession?.user || null);

        if (!currentSession?.user) {
          setProfile(null);
          setLoading(false);
          return;
        }

        setTimeout(() => {
          loadProfile(currentSession.user).finally(() => {
            setLoading(false);
          });
        }, 0);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function registerParent(
    fullName,
    phone,
    preferredLanguage
  ) {
    const cleanName = String(fullName || "").trim();
    const cleanPhone = String(phone || "").trim();

    if (!cleanName || !cleanPhone) {
      return {
        success: false,
        error: "Name and mobile number are required."
      };
    }

    const {
      data: authData,
      error: authError
    } = await supabase.auth.signInAnonymously();

    if (authError) {
      console.error(
        "Anonymous authentication error:",
        authError
      );

      return {
        success: false,
        error: authError.message
      };
    }

    const currentUser = authData?.user;

    if (!currentUser) {
      return {
        success: false,
        error: "Unable to create your account."
      };
    }

    const { data, error } = await supabase
      .from("profiles")
      .update({
        full_name: cleanName,
        phone_number: cleanPhone,
        preferred_language:
          preferredLanguage || "en",
        role: "parent",
        status: "active"
      })
      .eq("id", currentUser.id)
      .select("*")
      .single();

    if (error) {
      console.error(
        "Parent profile update error:",
        error
      );

      return {
        success: false,
        error: error.message
      };
    }

    setSession(authData.session);
    setUser(currentUser);
    setProfile(data);

    return {
      success: true,
      user: currentUser,
      profile: data
    };
  }

  async function signInStaff(email, password) {
    const cleanEmail = String(email || "").trim();

    if (!cleanEmail || !password) {
      return {
        success: false,
        error: "Email and password are required."
      };
    }

    const {
      data,
      error
    } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password
    });

    if (error) {
      return {
        success: false,
        error: error.message
      };
    }

    const currentUser = data?.user;

    if (!currentUser) {
      return {
        success: false,
        error: "Unable to sign in."
      };
    }

    const currentProfile =
      await loadProfile(currentUser);

    if (!currentProfile) {
      await supabase.auth.signOut();

      return {
        success: false,
        error: "Staff profile was not found."
      };
    }

    if (
      currentProfile.role !== "facilitator" &&
      currentProfile.role !== "super_admin"
    ) {
      await supabase.auth.signOut();

      return {
        success: false,
        error: "This account does not have staff access."
      };
    }

    if (currentProfile.status === "suspended") {
      await supabase.auth.signOut();

      return {
        success: false,
        error: "This account has been suspended."
      };
    }

    setSession(data.session);
    setUser(currentUser);
    setProfile(currentProfile);

    return {
      success: true,
      user: currentUser,
      profile: currentProfile
    };
  }

  async function logout() {
    const { error } =
      await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error);
    }

    setSession(null);
    setUser(null);
    setProfile(null);
  }

  return React.createElement(
    AuthContext.Provider,
    {
      value: {
        session,
        user,
        profile,
        loading,

        registerParent,
        signInStaff,
        logout,

        isAuthenticated: Boolean(session),
        isAnonymous: Boolean(user?.is_anonymous),

        role: profile?.role || null,

        isParent:
          profile?.role === "parent",

        isFacilitator:
          profile?.role === "facilitator",

        isSuperAdmin:
          profile?.role === "super_admin",

        isStaff:
          profile?.role === "facilitator" ||
          profile?.role === "super_admin"
      }
    },
    children
  );
}

export function useAuth() {
  return useContext(AuthContext);
}