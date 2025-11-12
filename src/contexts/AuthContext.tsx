import { createContext, useState, useEffect, type ReactNode } from "react";
import axiosInstance from "../api/axiosInstance";

export interface User {
  id: string;
  email: string;
  name: string;
  lastName?: string;
}

export interface RegisterObject {
  email: string;
  password: string;
  name: string;
  lastName?: string;
  phone?: string;
  agreedTerms: boolean;
  marketingConsent: boolean;
  role?: string;
  collaborators?: Collaborators[];
}

export interface Collaborators {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
}
export interface AuthContextType {
  user: User | null;
  isAuthLoading: boolean; // Only for initial auth check
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axiosInstance.get("/auth/me", {
        skipErrorToast: true,
      });
      setUser(response.data.user);
    } catch (error) {
      console.error("Error checking authentication:", error);
      setUser(null);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    const response = await axiosInstance.post("/auth/login", {
      email,
      password,
    });
    setUser(response.data.user);
  };

  const register = async (object: RegisterObject) => {
    const response = await axiosInstance.post("/auth/register", {
      ...object,
    });
    setUser(response.data.user);
  };

  const logout = async () => {
    await axiosInstance.post("/auth/logout", { skipErrorToast: true });
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthLoading, login, logout, register }}
    >
      {children}
    </AuthContext.Provider>
  );
};
