'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Heart,
  TrendingUp,
  Zap,
  Users,
  Loader2,
  FolderKanban,
  PiggyBank,
  HandCoins,
} from 'lucide-react';

import DashboardHeader from './DashboardHeader';
import StatCard from './StatCard';
import RecentDonationsList from './RecentDonationsList';
import MonthlyGoalCard from './MonthlyGoalCard';
import { DashboardStore, useDashboardStore } from '@/app/store/useDashboardStore';
import { authStore } from '@/app/store/auth-result.store';

const getStatCardsData = (store: DashboardStore) => [
  {
    title: 'Total Donated',
    value: `$${store.totalDonated.toLocaleString()}`,
    // subtext: '+15% from last month',
    icon: HandCoins,
    iconColor: 'text-rose-500', // warmer, donation feel
  },
  {
    title: 'Campaigns Supported',
    value: store.campaignsSupported.toLocaleString(),
    // subtext: '3 new this month',
    icon: Heart,
    iconColor: 'text-pink-500', // community/support vibe
  },
  {
    title: 'Total Campaigns Created',
    value: store.impactScore.toString(),
    // subtext: 'Your hosted campaigns',
    icon: FolderKanban,
    iconColor: 'text-indigo-500', // creative/project feel
  },
  {
    title: 'Total Funds Received',
    value: `$${store.livesImpacted.toLocaleString()}`,
    // subtext: 'Overall raised amount',
    icon: PiggyBank,
    iconColor: 'text-emerald-500', // money/funding tone
  },
];

const DashboardPage = () => {
  const { auth, clearAuth } = authStore();
  const isAuthenticated = !!auth;
  const router = useRouter();
  const store = useDashboardStore(); // Store တစ်ခုလုံးကို ယူသုံးခြင်း

  const statCardsData = getStatCardsData(store);

  // 🔑 Data Fetching Logic (Authentication/Loading/Error)
  if (store.isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh] text-center text-xl text-gray-500">
        <Loader2 size={24} className="animate-spin mr-3" />
        Loading your impact dashboard...
      </div>
    );
  }

  if (store.error) {
    return <div className="text-center text-red-600 p-8">Error: {store.error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* 1. Header */}
        <DashboardHeader />

        {/* 2. Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCardsData.map((card, index) => (
            <StatCard key={index} {...card} />
          ))}
        </div>

        {/* 3 & 4. Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 3. Recent Donations List */}
          <div className="lg:col-span-2">
            <RecentDonationsList />
          </div>

          {/* 4. Monthly Goal Card */}
          <div className="lg:col-span-1">
            <MonthlyGoalCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;