"use client"

import { useState } from "react"
import { useAuthStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, EyeOff, Shield, Settings } from "lucide-react"

interface LoginFormProps {
  onSuccess: () => void
  onAdminPanel?: () => void
}

export function LoginForm({ onSuccess, onAdminPanel }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const login = useAuthStore((state) => state.login)
  const isAdmin = useAuthStore((state) => state.isAdmin)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    
    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }
    
    const success = login(email, password)
    if (success) {
      onSuccess()
    } else {
      setError("Invalid credentials")
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Admin Panel Button - Top Right */}
      <div className="absolute top-4 right-4 z-10">
        <Button
          variant="outline"
          size="sm"
          onClick={onAdminPanel}
          className="border-[#000080] text-[#000080] hover:bg-blue-50 shadow-md"
        >
          <Settings className="w-4 h-4 mr-1" />
          Admin Panel
        </Button>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Header with Indian Flag Colors */}
          <div className="mb-6 rounded-t-xl overflow-hidden">
            <div className="h-2 bg-[#FF9933]" />
            <div className="h-2 bg-white flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-[#000080] rounded-full" />
            </div>
            <div className="h-2 bg-[#138808]" />
          </div>

          <Card className="border-2 border-orange-200 shadow-xl">
            <CardHeader className="text-center pb-2">
              <div className="mx-auto mb-3 w-16 h-16 rounded-full bg-gradient-to-br from-[#FF9933] via-white to-[#138808] flex items-center justify-center">
                <Shield className="w-8 h-8 text-[#000080]" />
              </div>
              <CardTitle className="text-2xl font-bold text-[#000080]">
                Mera Bharat Mahan
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">Meter Reading Editor</p>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700">
                    User ID
                  </Label>
                  <Input
                    id="email"
                    type="text"
                    placeholder="Enter your User ID"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border-gray-300 focus:border-[#FF9933] focus:ring-[#FF9933]"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-gray-700">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-gray-300 focus:border-[#FF9933] focus:ring-[#FF9933] pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-gray-300 text-[#FF9933] focus:ring-[#FF9933]"
                  />
                  <Label htmlFor="remember" className="text-sm text-gray-600">
                    Remember Me
                  </Label>
                </div>

                {error && (
                  <p className="text-red-500 text-sm text-center">{error}</p>
                )}

                <Button
                  type="submit"
                  className="w-full bg-[#FF9933] hover:bg-[#e68a2e] text-white font-semibold py-2.5"
                >
                  Login
                </Button>
              </form>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-center text-sm text-gray-500">
                  {"सबका साथ सबका विकास"}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Footer with Tricolor */}
          <div className="mt-6 rounded-b-xl overflow-hidden">
            <div className="h-1 bg-[#FF9933]" />
            <div className="h-1 bg-white" />
            <div className="h-1 bg-[#138808]" />
          </div>
        </div>
      </div>
    </div>
  )
}
