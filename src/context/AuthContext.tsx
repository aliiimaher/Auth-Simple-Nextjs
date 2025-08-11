"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { AppUser } from "@/lib/types";
import { storage } from "@/lib/storage";

const STORAGE_KEY = "dkm_user";

interface AuthContextType {
  user: AppUser | null;
  isReady: boolean;
  setUser: (u: AppUser | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const saved = storage.get<AppUser>(STORAGE_KEY);
    if (saved) setUser(saved);
    setIsReady(true);
  }, []);

  const logout = () => {
    storage.remove(STORAGE_KEY);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, isReady, setUser, logout }),
    [user, isReady]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export { STORAGE_KEY };
