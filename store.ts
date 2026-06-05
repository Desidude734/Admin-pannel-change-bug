import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  email: string
  password: string
  role: 'admin' | 'user'
}

interface AuthState {
  users: User[]
  currentUser: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
  updateUserCredentials: (email: string, password: string) => void
  isAuthenticated: () => boolean
  isAdmin: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: [
        { id: '1', email: 'VibecheckDesi', password: '9720100328', role: 'admin' },
        { id: '2', email: 'user@mohitt', password: 'mohit@user', role: 'user' },
      ],
      currentUser: null,
      login: (email: string, password: string) => {
        const user = get().users.find(
          (u) => u.email === email && u.password === password
        )
        if (user) {
          set({ currentUser: user })
          return true
        }
        return false
      },
      logout: () => set({ currentUser: null }),
      updateUserCredentials: (email: string, password: string) => {
        set((state) => ({
          users: state.users.map((u) =>
            u.role === 'user' ? { ...u, email, password } : u
          ),
        }))
      },
      isAuthenticated: () => get().currentUser !== null,
      isAdmin: () => get().currentUser?.role === 'admin',
    }),
    {
      name: 'meter-auth-storage',
    }
  )
)

export interface MeterFolder {
  id: string
  name: string
  image: string
}

export const meterFolders: MeterFolder[] = [
  { id: '1', name: 'Secure Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/secure-jzrQyzeCL3xCk0ZvaobIsiheMt7STs.png' },
  { id: '2', name: 'EM101+ Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/em101-ceH2NhKud0V2hmxIgrKgqcBVIjD8dY.jpg' },
  { id: '3', name: 'Genus Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/genus-QJlfm5A6P9yFaTs0lIjt6HJctCpudE.png' },
  { id: '4', name: 'Capital Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/capital-YtBXn1Z2cRVcY4LZ0IPUKZK6u5X6Kt.png' },
  { id: '5', name: 'ER300P Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1780592712744-gRzWUnrXtB1pzqeOnloItYatD8jmU4.png' },
  { id: '6', name: 'Flash Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/flash-YtywzjKpzheYiGdfSs36nRy0GzvUHj.png' },
  { id: '7', name: 'ER300P 3-Phase', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20250810_154611-UwZy4r4TBahG1mJ4DdB4n4Yv0YT96T.jpg' },
  { id: '8', name: 'Bentec Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bentec-n3AFJVZHoQYN41jY347p86lVZzScwv.png' },
  { id: '9', name: 'LAN Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/lan-sBP3IIDjTZITLVdB8lWNdqaqDLwO0D.png' },
  { id: '10', name: 'Maxwell Meter', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/maxwell-I9DMsMs8KaLHUX846rffCoTBPGoPn4.png' },
  { id: '11', name: 'Genus 3-Phase', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260120_144147-IE7lCAwLWJzM4bicTB2GuHFYzMZpNI.jpg' },
]
