'use client'
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types";

interface AuthStore {
  user:   User | null;
  token:  string | null;
  isAuth: boolean;
  login:  (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user:   null,
      token:  null,
      isAuth: false,
      login: (user, token) => {
        if (typeof window !== "undefined") {
          localStorage.setItem("access_token", token);
        }
        set({ user, token, isAuth: true });
      },
      logout: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("access_token");
        }
        set({ user: null, token: null, isAuth: false });
      },
    }),
    { name: "auth-storage", partialize: (s) => ({ user: s.user, token: s.token, isAuth: s.isAuth }) }
  )
);