import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  savedProperties: string[];
}

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
  toggleSavedProperty: (propertyId: string) => void;
  isPropertySaved: (propertyId: string) => boolean;
  updateProfile: (data: { name?: string; password?: string; currentPassword?: string }) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = "propvault_user";

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setIsLoading(false);
  }, []);

  function persist(u: User | null) {
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
    setUser(u);
  }

  async function signIn(email: string, password: string) {
    await new Promise((r) => setTimeout(r, 700));
    if (!email || !password) return { success: false, error: "Please enter your email and password." };
    if (password.length < 6) return { success: false, error: "Password must be at least 6 characters." };

    const existing = localStorage.getItem(`propvault_account_${email.toLowerCase()}`);
    if (!existing) return { success: false, error: "No account found with that email. Try creating one." };

    const account = JSON.parse(existing);
    if (account.password !== password) return { success: false, error: "Incorrect password. Please try again." };

    const u: User = { id: account.id, name: account.name, email: account.email, savedProperties: account.savedProperties || [] };
    persist(u);
    return { success: true };
  }

  async function signUp(name: string, email: string, password: string) {
    await new Promise((r) => setTimeout(r, 800));
    if (!name.trim()) return { success: false, error: "Please enter your full name." };
    if (!email.includes("@")) return { success: false, error: "Please enter a valid email address." };
    if (password.length < 6) return { success: false, error: "Password must be at least 6 characters." };

    const key = `propvault_account_${email.toLowerCase()}`;
    if (localStorage.getItem(key)) return { success: false, error: "An account already exists with this email." };

    const account = { id: `user_${Date.now()}`, name: name.trim(), email: email.toLowerCase(), password, savedProperties: [] };
    localStorage.setItem(key, JSON.stringify(account));

    const u: User = { id: account.id, name: account.name, email: account.email, savedProperties: [] };
    persist(u);
    return { success: true };
  }

  function signOut() {
    persist(null);
  }

  async function updateProfile(data: { name?: string; password?: string; currentPassword?: string }) {
    if (!user) return { success: false, error: "Not signed in." };
    await new Promise((r) => setTimeout(r, 600));
    const key = `propvault_account_${user.email}`;
    const account = JSON.parse(localStorage.getItem(key) || "{}");

    if (data.password) {
      if (!data.currentPassword) return { success: false, error: "Please enter your current password." };
      if (account.password !== data.currentPassword) return { success: false, error: "Current password is incorrect." };
      if (data.password.length < 6) return { success: false, error: "New password must be at least 6 characters." };
      account.password = data.password;
    }

    if (data.name) {
      if (!data.name.trim()) return { success: false, error: "Name cannot be empty." };
      account.name = data.name.trim();
    }

    localStorage.setItem(key, JSON.stringify(account));
    const updated = { ...user, name: account.name };
    persist(updated);
    return { success: true };
  }

  function toggleSavedProperty(propertyId: string) {
    if (!user) return;
    const saved = user.savedProperties.includes(propertyId)
      ? user.savedProperties.filter((id) => id !== propertyId)
      : [...user.savedProperties, propertyId];
    const updated = { ...user, savedProperties: saved };

    const key = `propvault_account_${user.email}`;
    const account = JSON.parse(localStorage.getItem(key) || "{}");
    localStorage.setItem(key, JSON.stringify({ ...account, savedProperties: saved }));
    persist(updated);
  }

  function isPropertySaved(propertyId: string) {
    return user?.savedProperties.includes(propertyId) ?? false;
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, toggleSavedProperty, isPropertySaved, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export { getInitials };
