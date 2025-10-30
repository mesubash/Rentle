"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Search, Heart, Sun, Moon, LogOut, User, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const { isLoggedIn, userRole, logout } = useAuth()
  const router = useRouter()

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark"
    setIsDark(!isDark)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
    router.push("/")
  }

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/categories", label: "Browse" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ]

  const navItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.05, duration: 0.3 },
    }),
  }

  const isActive = (href: string) => {
    if (typeof window !== "undefined") {
      return window.location.pathname === href
    }
    return false
  }

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-accent-foreground font-bold">
                R
              </div>
              <span className="hidden sm:inline">Rentle</span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                custom={i}
                variants={navItemVariants}
                initial="hidden"
                animate="visible"
                className="relative"
              >
                {isActive(link.href) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-secondary rounded-lg"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Link
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg block ${
                    isActive(link.href) ? "text-accent" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {isLoggedIn && (
              <>
                {/* Search and Favorites */}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="ghost" size="icon" className="hidden sm:flex">
                    <Search className="w-5 h-5" />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="ghost" size="icon" className="hidden sm:flex">
                    <Heart className="w-5 h-5" />
                  </Button>
                </motion.div>
              </>
            )}

            {/* Looking for rooms link - only show for non-logged-in users */}
            {!isLoggedIn && (
              <motion.a
                href="https://khojdu.subashsdhami.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:block text-sm font-medium text-accent cursor-pointer"
                whileHover={{ scale: 1.05, x: 2 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  Looking for rooms?
                </motion.span>
              </motion.a>
            )}

            {/* Theme Toggle */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="icon" onClick={toggleTheme}>
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
            </motion.div>

            {/* User Menu or Get Started */}
            {isLoggedIn ? (
              <div className="hidden sm:block relative">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    <Avatar className="w-9 h-9 cursor-pointer">
                      <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rentle" alt="User" />
                      <AvatarFallback>{userRole === "admin" ? "AD" : "RU"}</AvatarFallback>
                    </Avatar>
                  </button>
                </motion.div>

                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg overflow-hidden"
                    >
                      <div className="p-4 border-b border-border">
                        <p className="text-sm font-medium capitalize">
                          {userRole === "admin" ? "Admin Account" : "User Account"}
                        </p>
                        <p className="text-xs text-muted-foreground">user@rentle.com</p>
                      </div>
                      <div className="p-2 space-y-1">
                        <Link href={userRole === "admin" ? "/admin/dashboard" : "/dashboard"}>
                          <motion.button
                            className="w-full text-left px-4 py-2 text-sm hover:bg-secondary rounded-lg transition-colors flex items-center gap-2"
                            whileHover={{ x: 4 }}
                          >
                            <User className="w-4 h-4" />
                            {userRole === "admin" ? "Admin Dashboard" : "My Dashboard"}
                          </motion.button>
                        </Link>
                        <Link href="/dashboard/listings">
                          <motion.button
                            className="w-full text-left px-4 py-2 text-sm hover:bg-secondary rounded-lg transition-colors flex items-center gap-2"
                            whileHover={{ x: 4 }}
                          >
                            <Settings className="w-4 h-4" />
                            Settings
                          </motion.button>
                        </Link>
                        <motion.button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-destructive/10 text-destructive rounded-lg transition-colors flex items-center gap-2"
                          whileHover={{ x: 4 }}
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:block">
                <Link href="/auth/login">
                  <Button size="sm">Get Started</Button>
                </Link>
              </motion.div>
            )}

            {/* Mobile Menu Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="md:hidden">
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden pb-4 space-y-2 overflow-hidden"
            >
              {navLinks.map((link) => (
                <motion.div key={link.href} whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Link
                    href={link.href}
                    className={`block px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                      isActive(link.href)
                        ? "text-accent bg-secondary"
                        : "text-muted-foreground hover:text-accent hover:bg-secondary"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href="https://khojdu.subashsdhami.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
              >
                Looking for rooms?
              </motion.a>
              <div className="flex gap-2 px-4 pt-2">
                {isLoggedIn ? (
                  <>
                    <Link href={userRole === "admin" ? "/admin/dashboard" : "/dashboard"} className="flex-1">
                      <Button className="w-full">Dashboard</Button>
                    </Link>
                    <Button className="flex-1 bg-transparent" variant="outline" onClick={handleLogout}>
                      Logout
                    </Button>
                  </>
                ) : (
                  <Link href="/auth/login" className="flex-1">
                    <Button className="w-full">Get Started</Button>
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
