"use client"

import { useState, useEffect } from "react"
import { useAuthStore, MeterFolder } from "@/lib/store"
import { LoginForm } from "@/components/login-form"
import { MeterDashboard } from "@/components/meter-dashboard"
import { MeterEditor } from "@/components/meter-editor"
import { AdminPanel } from "@/components/admin-panel"

type View = "login" | "dashboard" | "editor" | "admin" | "admin-login"

export default function Home() {
  const [view, setView] = useState<View>("login")
  const [selectedMeter, setSelectedMeter] = useState<MeterFolder | null>(null)
  const { currentUser, isAdmin, login, logout } = useAuthStore()

  // Check authentication on mount
  useEffect(() => {
    if (currentUser) {
      setView("dashboard")
    } else {
      setView("login")
    }
  }, [currentUser])

  const handleLoginSuccess = () => {
    // If logged in as admin and was trying to access admin panel
    if (isAdmin()) {
      setView("admin")
    } else {
      setView("dashboard")
    }
  }

  const handleSelectMeter = (meter: MeterFolder) => {
    setSelectedMeter(meter)
    setView("editor")
  }

  const handleBackToDashboard = () => {
    setSelectedMeter(null)
    setView("dashboard")
  }

  const handleAdminPanel = () => {
    // If already logged in as admin, go directly to admin panel
    if (currentUser && isAdmin()) {
      setView("admin")
    } else {
      // Show admin login prompt
      setView("admin-login")
    }
  }

  const handleBackFromAdmin = () => {
    // If admin, go to dashboard
    if (currentUser && isAdmin()) {
      setView("dashboard")
    } else {
      // Go back to login
      logout()
      setView("login")
    }
  }

  const handleAdminLoginSuccess = () => {
    if (isAdmin()) {
      setView("admin")
    } else {
      // Non-admin tried to access admin panel - show error
      logout()
      setView("login")
    }
  }

  // Render based on current view
  switch (view) {
    case "login":
      return <LoginForm onSuccess={handleLoginSuccess} onAdminPanel={handleAdminPanel} />
    
    case "admin-login":
      return (
        <AdminLoginPage 
          onSuccess={handleAdminLoginSuccess} 
          onBack={() => setView("login")}
        />
      )
    
    case "dashboard":
      return (
        <MeterDashboard
          onSelectMeter={handleSelectMeter}
          onAdminPanel={handleAdminPanel}
        />
      )
    
    case "editor":
      return selectedMeter ? (
        <MeterEditor meter={selectedMeter} onBack={handleBackToDashboard} />
      ) : (
        <MeterDashboard
          onSelectMeter={handleSelectMeter}
          onAdminPanel={handleAdminPanel}
        />
      )
    
    case "admin":
      return <AdminPanel onBack={handleBackFromAdmin} />
    
    default:
      return <LoginForm onSuccess={handleLoginSuccess} onAdminPanel={handleAdminPanel} />
  }
}

// Admin Login Page Component
function AdminLoginPage({ onSuccess, onBack }: { onSuccess: () => void; onBack: () => void }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const { login, isAdmin } = useAuthStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    const success = login(email, password)
    if (success && isAdmin()) {
      onSuccess()
    } else {
      setError("Invalid admin credentials")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-green-50 p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 rounded-t-xl overflow-hidden">
          <div className="h-2 bg-[#FF9933]" />
          <div className="h-2 bg-white flex items-center justify-center">
            <div className="w-3 h-3 border-2 border-[#000080] rounded-full" />
          </div>
          <div className="h-2 bg-[#138808]" />
        </div>

        <div className="bg-white border-2 border-orange-200 rounded-lg shadow-xl p-6">
          <div className="text-center mb-6">
            <div className="mx-auto mb-3 w-16 h-16 rounded-full bg-gradient-to-br from-[#FF9933] via-white to-[#138808] flex items-center justify-center">
              <svg className="w-8 h-8 text-[#000080]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#000080]">Admin Login</h2>
            <p className="text-sm text-gray-600 mt-1">Enter admin credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Admin ID</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Admin ID"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9933]"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF9933] pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onBack}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-[#000080] text-white rounded-md hover:bg-[#000060]"
              >
                Login as Admin
              </button>
            </div>
          </form>
        </div>

        <div className="mt-6 rounded-b-xl overflow-hidden">
          <div className="h-1 bg-[#FF9933]" />
          <div className="h-1 bg-white" />
          <div className="h-1 bg-[#138808]" />
        </div>
      </div>
    </div>
  )
}
