"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

import { authenticate } from "@/lib/offboarding/auth"
import type { AuthUser } from "@/lib/offboarding/types"

type LoginOutcome = { ok: true; redirectTo: string } | { ok: false; error: string }

type AuthContextType = {
  user: AuthUser | null
  login: (username: string, password: string) => LoginOutcome
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  function login(username: string, password: string): LoginOutcome {
    const result = authenticate(username, password)

    if (!result.ok) {
      return { ok: false, error: result.error }
    }

    setUser(result.user)
    return { ok: true, redirectTo: result.redirectTo }
  }

  function logout() {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
