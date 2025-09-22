"use client"

import { AuthProvider } from "@/components/auth-context"
import { AuthPage } from "@/components/auth-page"

export default function HomePage() {
  return (
    <AuthProvider>
      <AuthPage />
    </AuthProvider>
  )
}
