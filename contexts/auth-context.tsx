"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type UserRole = "user" | "admin" | null

interface AuthContextType {
  isLoggedIn: boolean
  userRole: UserRole
  login: (role: UserRole) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<UserRole>(null)

  useEffect(() => {
    const savedAuth = localStorage.getItem("auth")
    if (savedAuth) {
      const { isLoggedIn: savedLoggedIn, userRole: savedRole } = JSON.parse(savedAuth)
      setIsLoggedIn(savedLoggedIn)
      setUserRole(savedRole)
    }
  }, [])

  const login = (role: UserRole) => {
    setIsLoggedIn(true)
    setUserRole(role)
    localStorage.setItem("auth", JSON.stringify({ isLoggedIn: true, userRole: role }))
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    localStorage.removeItem("auth")
  }

  return <AuthContext.Provider value={{ isLoggedIn, userRole, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
