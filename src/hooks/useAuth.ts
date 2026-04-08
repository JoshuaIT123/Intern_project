"use client";

import { createContext, useContext, useState, useEffect, ReactNode, createElement } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "manager" | "viewer";
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo credentials - in production, use proper backend authentication
const DEMO_USERS = [
  { email: "admin@tvplatform.com", password: "admin123", name: "Admin User", role: "admin" as const },
  { email: "manager@tvplatform.com", password: "manager123", name: "TV Manager", role: "manager" as const },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem("tv_platform_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("tv_platform_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const foundUser = DEMO_USERS.find(
      u => u.email === email && u.password === password
    );
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      const user = { ...userWithoutPassword, id: "1" };
      setUser(user);
      localStorage.setItem("tv_platform_user", JSON.stringify(user));
      return true;
    }
    
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("tv_platform_user");
  };

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    
    const permissions: Record<string, string[]> = {
      admin: ["view", "edit", "delete", "stream", "settings"],
      manager: ["view", "edit", "stream"],
      viewer: ["view"],
    };
    
    return permissions[user.role]?.includes(permission) || false;
  };

  const contextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    hasPermission,
  };

  return createElement(AuthContext.Provider, { value: contextValue }, children);
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
