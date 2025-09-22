"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  username: string
  email: string
  department: string
}

interface AuthContextType {
  user: User | null
  login: (username: string, otp: string) => Promise<boolean>
  signup: (username: string, email: string, department: string) => Promise<boolean>
  logout: () => void
  requestOTP: (username: string) => Promise<boolean>
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem("kmrl_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
    }
  }, [])

  const signup = async (username: string, email: string, department: string): Promise<boolean> => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Store user data (in real app, this would be sent to backend)
      const userData = { username, email, department }
      localStorage.setItem("kmrl_signup_data", JSON.stringify(userData))

      return true
    } catch (error) {
      return false
    }
  }

  const requestOTP = async (username: string): Promise<boolean> => {
    try {
      // Simulate OTP request
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // In real app, this would send OTP to user's email/phone
      console.log(`OTP sent to ${username}: 123456`)

      return true
    } catch (error) {
      return false
    }
  }

  const login = async (username: string, otp: string): Promise<boolean> => {
    try {
      // Simulate OTP verification
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // For demo purposes, accept OTP "123456"
      if (otp !== "123456") {
        return false
      }

      // Get user data from signup
      const signupData = localStorage.getItem("kmrl_signup_data")
      if (!signupData) {
        return false
      }

      const userData = JSON.parse(signupData)
      if (userData.username !== username) {
        return false
      }

      const user: User = {
        id: "1",
        username: userData.username,
        email: userData.email,
        department: userData.department,
      }

      setUser(user)
      setIsAuthenticated(true)
      localStorage.setItem("kmrl_user", JSON.stringify(user))

      return true
    } catch (error) {
      return false
    }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("kmrl_user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        requestOTP,
        isAuthenticated,
      }}
    >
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
