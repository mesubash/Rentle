"use client"

import type React from "react"

import { useEffect, useState } from "react"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Check for saved theme preference or default to dark
    const theme = localStorage.getItem("theme") || "dark"
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [])

  if (!mounted) return <>{children}</>

  return <>{children}</>
}
