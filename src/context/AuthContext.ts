import { createContext } from "react";

export type AuthContextValue = {
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  logout: () => void;
};

const defaultAuthContextValue: AuthContextValue = {
  token: null,
  isAuthenticated: false,
  login: () => {
    if (import.meta.env.DEV) {
      console.warn("AuthProvider belum ditambahkan ke tree.");
    }
  },
  logout: () => {
    if (import.meta.env.DEV) {
      console.warn("AuthProvider belum ditambahkan ke tree.");
    }
  },
};

export const AuthContext = createContext<AuthContextValue>(defaultAuthContextValue);
