"use client"

import { useState } from "react"
import { SignInForm } from "./sign-in-form"
import { SignUpForm } from "./sign-up-form"
import { KMRLDashboard } from "./kmrl-dashboard"
import { useAuth } from "./auth-context"
import { Button } from "@/components/ui/button"

export function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [language, setLanguage] = useState<"en" | "ml">("en")
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <KMRLDashboard />
  }

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ml" : "en")
  }

  const text = {
    en: {
      title: "KMRL Document Management",
      subtitle: "Kochi Metro Rail Limited",
    },
    ml: {
      title: "കെഎംആർഎൽ ഡോക്യുമെന്റ് മാനേജ്മെന്റ്",
      subtitle: "കൊച്ചി മെട്രോ റെയിൽ ലിമിറ്റഡ്",
    },
  }

  return (
    <div className={`min-h-screen flex ${isDark ? "dark" : ""}`}>
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative text-white flex-col justify-center items-center p-12">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://media.licdn.com/dms/image/v2/C561BAQFPWjm1kzcrFA/company-background_10000/company-background_10000/0/1626412086283/metrorailkochi_cover?e=2147483647&v=beta&t=TCFoNVMhKPidUMFdJ0npIe37NO7mvE2H3qv-gs1ov1A')`,
          }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="text-center relative z-10">
          <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">{text[language].title}</h1>
          <p className="text-xl opacity-90 mb-8 drop-shadow-md">{text[language].subtitle}</p>
          <div className="w-24 h-1 bg-white/30 mx-auto"></div>
        </div>
      </div>

      {/* Right Side - Auth Forms */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 bg-background relative">
        {/* Theme and Language Toggle */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button variant="outline" size="icon" onClick={toggleTheme} className="h-9 w-9 bg-transparent">
            {isDark ? "☀️" : "🌙"}
          </Button>
          <Button variant="outline" size="sm" onClick={toggleLanguage} className="h-9 px-3 bg-transparent">
            🌐 {language === "en" ? "മലയാളം" : "English"}
          </Button>
        </div>

        {/* Mobile Logo */}
        <div className="lg:hidden mb-8 text-center">
          <h1 className="text-2xl font-bold text-foreground">{text[language].title}</h1>
          <p className="text-muted-foreground">{text[language].subtitle}</p>
        </div>

        {/* Auth Forms */}
        {isSignUp ? (
          <SignUpForm onSwitchToSignIn={() => setIsSignUp(false)} />
        ) : (
          <SignInForm onSwitchToSignUp={() => setIsSignUp(true)} />
        )}
      </div>
    </div>
  )
}
