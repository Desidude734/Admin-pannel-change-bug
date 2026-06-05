"use client"

import { meterFolders, MeterFolder } from "@/lib/store"
import { useAuthStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, Settings, LogOut, FolderOpen } from "lucide-react"

interface MeterDashboardProps {
  onSelectMeter: (meter: MeterFolder) => void
  onAdminPanel: () => void
}

export function MeterDashboard({ onSelectMeter, onAdminPanel }: MeterDashboardProps) {
  const { currentUser, logout, isAdmin } = useAuthStore()

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] p-1">
        <div className="bg-white">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-[#000080]" />
              <div>
                <h1 className="text-xl font-bold text-[#000080]">Meter Reading Editor</h1>
                <p className="text-xs text-gray-500">Mera Bharat Mahan</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                Welcome, <strong className="text-[#000080]">{currentUser?.email}</strong>
              </span>
              {isAdmin() && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onAdminPanel}
                  className="border-[#000080] text-[#000080] hover:bg-blue-50"
                >
                  <Settings className="w-4 h-4 mr-1" />
                  Admin Panel
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="border-red-300 text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 pb-16">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-[#000080] mb-2">Select a Meter</h2>
          <p className="text-gray-600">Choose a meter folder to edit the reading</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {meterFolders.map((meter) => (
            <Card
              key={meter.id}
              className="group cursor-pointer overflow-hidden border-2 border-transparent hover:border-[#FF9933] transition-all duration-300 hover:shadow-lg"
              onClick={() => onSelectMeter(meter)}
            >
              <div className="aspect-[3/4] relative overflow-hidden bg-gray-100">
                <img
                  src={meter.image}
                  alt={meter.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <Button
                    size="sm"
                    className="w-full bg-[#FF9933] hover:bg-[#e68a2e] text-white"
                  >
                    <FolderOpen className="w-4 h-4 mr-1" />
                    Open
                  </Button>
                </div>
              </div>
              <div className="p-3 bg-white">
                <h3 className="font-semibold text-gray-800 text-sm text-center truncate">
                  {meter.name}
                </h3>
              </div>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0">
        <div className="h-1 bg-[#FF9933]" />
        <div className="h-1 bg-white" />
        <div className="h-1 bg-[#138808]" />
      </div>
    </div>
  )
}
