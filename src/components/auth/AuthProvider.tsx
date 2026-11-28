"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { SWRConfig } from "swr";
import { api } from "@/lib/api";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  username: string;
}

interface AuthResponse<T> {
  success: boolean;
  data: T;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  login: (identifier: string, password: string) => Promise<void>;
  signup: (details: { name: string; email: string; username: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Authentication failed. Please try again.";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api.get<AuthResponse<{ user: AuthUser | null }>>("/auth/me")
      .then((response) => {
        if (active) {
          setUser(response.data.data.user);
          setError(null);
        }
      })
      .catch((requestError: unknown) => {
        if (active) {
          setUser(null);
          setError(errorMessage(requestError));
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.get<AuthResponse<{ user: AuthUser | null }>>("/auth/me");
      setUser(response.data.data.user);
    } catch (requestError) {
      setUser(null);
      setError(errorMessage(requestError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback(async (identifier: string, password: string) => {
    const response = await api.post<AuthResponse<{ user: AuthUser }>>("/auth/login", {
      identifier,
      password,
    });
    setUser(response.data.data.user);
    setError(null);
  }, []);

  const signup = useCallback(async (details: {
    name: string;
    email: string;
    username: string;
    password: string;
  }) => {
    const response = await api.post<AuthResponse<{ user: AuthUser }>>("/auth/signup", details);
    setUser(response.data.data.user);
    setError(null);
  }, []);

  const logout = useCallback(async () => {
    await api.post("/auth/logout");
    setUser(null);
    setError(null);
  }, []);

  const value = useMemo(
    () => ({ user, isLoading, error, refresh, login, signup, logout }),
    [user, isLoading, error, refresh, login, signup, logout]
  );
  const swrConfig = useMemo(() => ({ provider: () => new Map() }), []);

  return (
    <AuthContext.Provider value={value}>
      <SWRConfig key={user?.id ?? "anonymous"} value={swrConfig}>
        {children}
      </SWRConfig>
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
