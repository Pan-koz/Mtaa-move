import { createContext, useContext, useState, type ReactNode } from "react";
import { api, authStorage } from "../lib/api";
import type { AuthUser } from "../types/auth";

/**
 * ASSUMPTIONS about the backend (adjust here if yours differs):
 *   POST /auth/login     { email, password }  ->  { accessToken, user }
 *   POST /auth/register  { fullName, email, phone?, password }
 */
interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export interface RegisterInput {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: RegisterInput) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(
    () => (authStorage.read()?.user as AuthUser | undefined) ?? null,
  );

  const login = async (email: string, password: string) => {
    const res = await api<LoginResponse>("/auth/login", { method: "POST", body: { email, password } });
    authStorage.write({ token: res.accessToken, user: res.user });
    setUser(res.user);
    return res.user;
  };

  
const register = async (input: RegisterInput) => {
  const res = await api<LoginResponse>("/auth/register", {
    method: "POST",
    body: input,
  });

  authStorage.write({
    token: res.accessToken,
    user: res.user,
  });

  setUser(res.user);

  return res.user;
};


  const logout = () => {
    authStorage.clear();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}