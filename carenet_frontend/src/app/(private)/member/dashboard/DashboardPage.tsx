'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, FolderKanban, PiggyBank, HandCoins, Loader2 } from 'lucide-react';

import {
  getTotalDonatedAmount,
  getTotalCampaignSupported,
  getMyCampaigns,
  getDonationsRecived,
} from '@/app/client/anonymous/client';

import StatCard from './StatCard';
import RecentDonationsList from './RecentDonationsList';
import MonthlyGoalCard from './MonthlyGoalCard';

// Types
interface Donation {
  title: string;
  date: string;
  amount: number;
  status: 'Completed' | 'Pending';
}

interface DashboardData {
  totalDonated: number;
  campaignsSupported: number;
  totalCampaigns: number;
  totalFundsReceived: number;
  recentDonations: Donation[];
  monthlyGoal: number;
  raisedThisMonth: number;
}

const DashboardPage: React.FC = () => {
  const router = useRouter();
  const [auth, setAuth] = useState(true); // authStore logic သေချာရင် replace လုပ်ပါ
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch API data
  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [donated, supported, campaigns, funds] = await Promise.all([
        getTotalDonatedAmount(),
        getTotalCampaignSupported(),
        getMyCampaigns(),
        getDonationsRecived(),
      ]);

      setData({
        totalDonated: donated.total || donated,
        campaignsSupported: supported.count || supported,
        totalCampaigns: campaigns.count || campaigns,
        totalFundsReceived: funds.total || funds,
        recentDonations: funds.recentDonations || [],
        monthlyGoal: funds.monthlyGoal || 0,
        raisedThisMonth: funds.raisedThisMonth || 0,
      });
    } catch (err) {
      console.error(err);
      setError('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!auth) router.push('/login');
    fetchDashboardData();
  }, [auth, router]);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-[70vh] text-xl text-gray-500">
        <Loader2 size={24} className="animate-spin mr-3" />
        Loading dashboard...
      </div>
    );

  if (error)
    return <div className="text-center text-red-600 p-8">{error}</div>;

  if (!data) return null;

  const statCardsData = [
    {
      title: 'Total Donated',
      value: `$${data.totalDonated.toLocaleString()}`,
      icon: HandCoins,
      iconColor: 'text-rose-500',
    },
    {
      title: 'Campaigns Supported',
      value: data.campaignsSupported.toLocaleString(),
      icon: Heart,
      iconColor: 'text-pink-500',
    },
    {
      title: 'Total Campaigns Created',
      value: data.totalCampaigns.toString(),
      icon: FolderKanban,
      iconColor: 'text-indigo-500',
    },
    {
      title: 'Total Funds Received',
      value: `$${data.totalFundsReceived.toLocaleString()}`,
      icon: PiggyBank,
      iconColor: 'text-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCardsData.map((card, idx) => (
            <StatCard key={idx} {...card} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <RecentDonationsList donations={data.recentDonations} />
          </div>
          <div className="lg:col-span-1">
            <MonthlyGoalCard raised={data.raisedThisMonth} goal={data.monthlyGoal} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
