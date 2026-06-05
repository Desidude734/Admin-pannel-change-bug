"use client"

import { useState } from "react"
import { useAuthStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowLeft, Save, User, Key, Shield, CheckCircle } from "lucide-react"

interface AdminPanelProps {
  onBack: () => void
}

export function AdminPanel({ onBack }: AdminPanelProps) {
  const { users, updateUserCredentials, logout } = useAuthStore()
  const currentUserData = users.find((u) => u.role === "user")
  
  const [newEmail, setNewEmail] = useState(currentUserData?.email || "")
  const [newPassword, setNewPassword] = useState(currentUserData?.password || "")
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    if (newEmail && newPassword) {
      updateUserCredentials(newEmail, newPassword)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }
  }

  const handleLogout = () => {
    logout()
    onBack()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-1">
        <div className="bg-white">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-[#000080]" />
              <div>
                <h1 className="text-xl font-bold text-[#000080]">Admin Panel</h1>
                <p className="text-xs text-gray-500">Mera Bharat Mahan</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-red-300 text-red-600 hover:bg-red-50"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-gray-600 hover:text-[#000080]"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card className="border-2 border-orange-200 shadow-lg">
          <CardHeader className="border-b border-orange-100 bg-gradient-to-r from-orange-50 to-green-50">
            <CardTitle className="text-[#000080] flex items-center gap-2">
              <User className="w-5 h-5" />
              User Credentials Management
            </CardTitle>
            <CardDescription>
              Update user login credentials. Users will need to use new credentials to login.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-6 space-y-6">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-800 mb-2">Current User Credentials</h3>
              <div className="text-sm text-blue-700">
                <p><strong>User ID:</strong> {currentUserData?.email}</p>
                <p><strong>Password:</strong> {currentUserData?.password}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Update Credentials</h3>
              
              <div className="space-y-2">
                <Label htmlFor="newEmail" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-500" />
                  New User ID
                </Label>
                <Input
                  id="newEmail"
                  type="text"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="Enter new user ID"
                  className="border-gray-300 focus:border-[#FF9933] focus:ring-[#FF9933]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword" className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-gray-500" />
                  New Password
                </Label>
                <Input
                  id="newPassword"
                  type="text"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="border-gray-300 focus:border-[#FF9933] focus:ring-[#FF9933]"
                />
              </div>
            </div>

            {saved && (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg border border-green-200">
                <CheckCircle className="w-5 h-5" />
                <span>Credentials updated successfully!</span>
              </div>
            )}

            <Button
              onClick={handleSave}
              className="w-full bg-[#FF9933] hover:bg-[#e68a2e] text-white font-semibold"
              disabled={!newEmail || !newPassword}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </CardContent>
        </Card>

        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-semibold text-yellow-800 mb-2">Admin Information</h3>
          <div className="text-sm text-yellow-700">
            <p><strong>Admin ID:</strong> VibecheckDesi</p>
            <p><strong>Admin Password:</strong> 9720100328</p>
            <p className="mt-2 text-xs text-yellow-600">
              Note: Admin credentials cannot be changed from this panel.
            </p>
          </div>
        </div>
      </main>

      {/* Footer Tricolor */}
      <div className="fixed bottom-0 left-0 right-0">
        <div className="h-1 bg-[#FF9933]" />
        <div className="h-1 bg-white" />
        <div className="h-1 bg-[#138808]" />
      </div>
    </div>
  )
}
