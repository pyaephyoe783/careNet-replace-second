import { create } from 'zustand'

// ------------------------------------
// 1. Types / Interfaces
// ------------------------------------
export interface Donation {
  title: string
  date: string
  amount: number
  status: 'Completed' | 'Pending'
}

export interface DashboardData {
  totalDonated: number
  campaignsSupported: number
  impactScore: number
  livesImpacted: number
  recentDonations: Donation[]
  monthlyGoal: number
  raisedThisMonth: number
}

// Global Store State
export interface DashboardStore extends DashboardData {
  totalCampaigns: number
  totalFundsReceived: number

  isLoading: boolean
  error: string | null

  // Actions
  fetchDashboardData: (userId: string) => Promise<void>
  setTotalDonated: (value: number) => void
  setCampaignsSupported: (value: number) => void
  setTotalCampaigns: (value: number) => void
  setTotalFundsReceived: (value: number) => void
  setLoading: (value: boolean) => void
  setError: (msg: string | null) => void
}

// ------------------------------------
// 2. Dummy Data
// ------------------------------------
const DUMMY_DATA: DashboardData = {
  totalDonated: 1425,
  campaignsSupported: 12,
  impactScore: 95,
  livesImpacted: 47,
  monthlyGoal: 300,
  raisedThisMonth: 225,
  recentDonations: [
    { title: 'Education for All', date: '2024-01-15', amount: 50, status: 'Completed' },
    { title: 'Clean Water Initiative', date: '2024-01-10', amount: 100, status: 'Completed' },
    { title: 'Healthcare Access', date: '2024-01-05', amount: 75, status: 'Completed' },
  ],
}

// ------------------------------------
// 3. Zustand Store
// ------------------------------------
export const useDashboardStore = create<DashboardStore>((set) => ({
  // Initial State
  totalDonated: 0,
  campaignsSupported: 0,
  impactScore: 0,
  livesImpacted: 0,
  recentDonations: [],
  monthlyGoal: 0,
  raisedThisMonth: 0,

  totalCampaigns: 0,
  totalFundsReceived: 0,

  isLoading: false,
  error: null,

  // 🔹 Fetch Dashboard Data
  fetchDashboardData: async (userId) => {
    set({ isLoading: true, error: null })

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      set({ ...DUMMY_DATA, isLoading: false })
    } catch (err) {
      console.error(`Failed to fetch dashboard data for user ${userId}:`, err)
      set({
        error: 'Failed to load user dashboard data. Please check your network.',
        isLoading: false,
      })
    }
  },

  // 🔹 Setter Functions (for API integration)
  setTotalDonated: (value) => set({ totalDonated: value }),
  setCampaignsSupported: (value) => set({ campaignsSupported: value }),
  setTotalCampaigns: (value) => set({ totalCampaigns: value }),
  setTotalFundsReceived: (value) => set({ totalFundsReceived: value }),
  setLoading: (value) => set({ isLoading: value }),
  setError: (msg) => set({ error: msg }),
}))