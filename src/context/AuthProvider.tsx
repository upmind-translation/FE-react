import { useCallback, useMemo, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";

const TOKEN_STORAGE_KEY = "token";

type AuthProviderProps = {
  children: ReactNode;
};

function decodeJwtPayload(token: string) {
  const parts = token.split(".");
  if (parts.length < 2) return null;

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const decoded = atob(
      base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=")
    );

    return JSON.parse(decoded) as { exp?: number };
  } catch (error) {
    console.error("Failed to decode token payload", error);
    return null;
  }
}

function isTokenValid(token: string | null): token is string {
  if (!token) return false;
  const payload = decodeJwtPayload(token);

  if (!payload) return false;
  if (payload.exp && Date.now() >= payload.exp * 1000) {
    return false;
  }

  return true;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [token, setToken] = useState<string | null>(() => {
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);

    if (isTokenValid(storedToken)) {
      return storedToken;
    }

    if (storedToken) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }

    return null;
  });

  const login = useCallback((newToken: string) => {
    if (!isTokenValid(newToken)) {
      throw new Error("Token tidak valid");
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, newToken);
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      login,
      logout,
    }),
    [token, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
