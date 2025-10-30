"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { Mail, Lock, Eye, EyeOff, Shield, User } from "lucide-react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"

export function LoginFormContent() {
  const router = useRouter()
  const { login } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState<"user" | "admin" | null>(null)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Login attempt:", formData, "Role:", selectedRole)

    login(selectedRole)

    if (selectedRole === "admin") {
      router.push("/admin/dashboard")
    } else if (selectedRole === "user") {
      router.push("/dashboard")
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
      />

      <motion.div
        className="w-full max-w-md relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-8">
          <motion.div
            className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center text-accent-foreground font-bold text-xl mx-auto mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            R
          </motion.div>
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your Rentle account</p>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mb-8">
          <motion.button
            onClick={() => setSelectedRole("user")}
            className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2 ${
              selectedRole === "user" ? "border-accent bg-accent/10" : "border-border hover:border-accent/50"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <User className="w-6 h-6" />
            <span className="text-sm font-medium">User Login</span>
          </motion.button>

          <motion.button
            onClick={() => setSelectedRole("admin")}
            className={`p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2 ${
              selectedRole === "admin" ? "border-red-500 bg-red-500/10" : "border-border hover:border-red-500/50"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Shield className="w-6 h-6" />
            <span className="text-sm font-medium">Admin Login</span>
          </motion.button>
        </motion.div>

        {/* Form Card */}
        <motion.div variants={itemVariants}>
          <Card className="p-8 mb-6 border-border/50 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <motion.input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 h-12 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                    whileFocus={{ scale: 1.02 }}
                    required
                  />
                </div>
              </motion.div>

              {/* Password */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <motion.input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-10 h-12 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                    whileFocus={{ scale: 1.02 }}
                    required
                  />
                  <motion.button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </motion.button>
                </div>
              </motion.div>

              {/* Remember Me & Forgot Password */}
              <motion.div variants={itemVariants} className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm">Remember me</span>
                </label>
                <Link href="/auth/forgot-password" className="text-sm text-accent hover:underline">
                  Forgot password?
                </Link>
              </motion.div>

              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  disabled={!selectedRole}
                  className={`w-full h-12 text-base rounded-lg font-medium transition-all ${
                    selectedRole
                      ? selectedRole === "admin"
                        ? "bg-red-500 text-white hover:shadow-lg hover:shadow-red-500/50"
                        : "bg-accent text-accent-foreground hover:shadow-lg"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  }`}
                  whileHover={selectedRole ? { scale: 1.02 } : {}}
                  whileTap={selectedRole ? { scale: 0.98 } : {}}
                >
                  {selectedRole
                    ? `Sign In as ${selectedRole === "admin" ? "Admin" : "User"}`
                    : "Select a role to continue"}
                </motion.button>
              </motion.div>
            </form>
          </Card>
        </motion.div>

        {/* Divider */}
        <motion.div variants={itemVariants} className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-background text-muted-foreground">Or continue with</span>
          </div>
        </motion.div>

        {/* Social Login */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mb-6">
          {["Google", "GitHub"].map((provider) => (
            <motion.button
              key={provider}
              className="h-12 border border-border rounded-lg hover:border-accent hover:bg-secondary transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {provider}
            </motion.button>
          ))}
        </motion.div>

        {/* Sign Up Link */}
        <motion.p variants={itemVariants} className="text-center text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/auth/signup" className="text-accent font-medium hover:underline">
            Sign up
          </Link>
        </motion.p>
      </motion.div>
    </div>
  )
}
