import { create } from 'zustand';
import {
  getTotalDonatedAmount,
  getTotalCampaignSupported,
  getMyCampaigns,
  getDonationsRecived,
} from '@/app/client/anonymous/client';

export interface Donation {
  title: string;
  date: string;
  amount: number;
  status: 'Completed' | 'Pending';
}

export interface DashboardStore {
  totalDonated: number;
  campaignsSupported: number;
  totalCampaigns: number;
  totalFundsReceived: number;
  recentDonations: Donation[];
  monthlyGoal: number;
  raisedThisMonth: number;
  isLoading: boolean;
  error: string | null;
  fetchDashboardData: () => Promise<void>;
  setError: (msg: string | null) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  totalDonated: 0,
  campaignsSupported: 0,
  totalCampaigns: 0,
  totalFundsReceived: 0,
  recentDonations: [],
  monthlyGoal: 0,
  raisedThisMonth: 0,
  isLoading: false,
  error: null,

  fetchDashboardData: async () => {
    set({ isLoading: true, error: null });
    try {
      const [donated, supported, campaigns, funds] = await Promise.all([
        getTotalDonatedAmount(),
        getTotalCampaignSupported(),
        getMyCampaigns(),
        getDonationsRecived(),
      ]);

      set({
        totalDonated: donated.total || donated,
        campaignsSupported: supported.count || supported,
        totalCampaigns: campaigns.count || campaigns,
        totalFundsReceived: funds.total || funds,
        recentDonations: funds.recentDonations || [],
        monthlyGoal: funds.monthlyGoal || 0,
        raisedThisMonth: funds.raisedThisMonth || 0,
        isLoading: false,
      });
    } catch (err) {
      console.error('Dashboard fetch error:', err);
      set({ isLoading: false, error: 'Failed to fetch dashboard data' });
    }
  },

  setError: (msg) => set({ error: msg }),
}));

// ✅ Add type export
export type DashboardStoreType = ReturnType<typeof useDashboardStore>;

export default useDashboardStore;