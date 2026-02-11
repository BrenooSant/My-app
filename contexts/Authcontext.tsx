import { supabase } from "@/lib/supabase";
import { Session, User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useState } from "react";

type AuthContextData = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  console.log("[AUTH] iniciando getSession");

  supabase.auth.getSession().then(({ data, error }) => {
    console.log("[AUTH] getSession result:", {
      hasSession: !!data.session,
      userId: data.session?.user?.id,
      error,
    });

    setSession(data.session);
    setUser(data.session?.user ?? null);
    setLoading(false);
  });

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event, session) => {
    console.log("[AUTH] onAuthStateChange:", {
      event,
      userId: session?.user?.id,
    });

    setSession(session);
    setUser(session?.user ?? null);
  });

  return () => subscription.unsubscribe();
}, []);

  async function signIn(email: string, password: string) {
  console.log("[AUTH] signIn called:", { email });

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  console.log("[AUTH] signIn response:", {
    hasUser: !!data?.user,
    hasSession: !!data?.session,
    error,
  });

  if (error) {
    throw error;
  }
}

  async function signOut() {
    await supabase.auth.signOut();
  }

  return (
    <AuthContext.Provider
      value={{ user, session, loading, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}