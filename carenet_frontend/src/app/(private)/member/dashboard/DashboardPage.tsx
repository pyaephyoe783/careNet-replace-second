'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Heart, 
  FolderKanban, 
  PiggyBank, 
  HandCoins, 
  Loader2, 
  TrendingUp,
  Users,
  Target,
  ArrowUpRight,
  RefreshCw
} from 'lucide-react';

import {
  getTotalDonatedAmount,
  getTotalCampaignSupported,
  getMyCampaigns,
  getDonationsRecived,
} from '@/app/client/anonymous/client';

import StatCard from './StatCard';
import RecentDonationsList from './RecentDonations';
import MonthlyGoalCard from './MonthlyGoalCard';
import RecentDonationsContainer from './RecentDonationContainer';
import Link from 'next/link';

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
  const [auth, setAuth] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch API data
  const fetchDashboardData = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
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
      setError('Failed to fetch dashboard data. Please try again.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!auth) router.push('/login');
    fetchDashboardData();
  }, [auth, router]);

  const handleRefresh = () => {
    fetchDashboardData(true);
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <Loader2 size={48} className="animate-spin text-blue-600 mx-auto mb-4" />
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin absolute top-0 left-1/2 transform -translate-x-1/2"></div>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Loading Dashboard</h2>
          <p className="text-gray-500">Getting your fundraising insights ready...</p>
        </div>
      </div>
    );

  if (error && !data)
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-red-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-4">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="text-red-500" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-red-700 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={handleRefresh}
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition transform hover:scale-105 shadow-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );

  if (!data) return null;

  const statCardsData = [
    {
      title: 'Total Donated',
      value: `$${data.totalDonated.toLocaleString()}`,
      icon: HandCoins,
      iconColor: 'text-rose-500',
      bgColor: 'bg-gradient-to-br from-rose-50 to-pink-100',
      borderColor: 'border-rose-200',
      trend: '+12%',
      description: 'All time donations'
    },
    {
      title: 'Campaigns Supported',
      value: data.campaignsSupported.toLocaleString(),
      icon: Heart,
      iconColor: 'text-pink-500',
      bgColor: 'bg-gradient-to-br from-pink-50 to-rose-100',
      borderColor: 'border-pink-200',
      trend: '+5%',
      description: 'Active engagements'
    },
    {
      title: 'Total Campaigns Created',
      value: data.totalCampaigns.toString(),
      icon: FolderKanban,
      iconColor: 'text-indigo-500',
      bgColor: 'bg-gradient-to-br from-indigo-50 to-purple-100',
      borderColor: 'border-indigo-200',
      trend: '+8%',
      description: 'Your initiatives'
    },
    {
      title: 'Total Funds Received',
      value: `$${data.totalFundsReceived.toLocaleString()}`,
      icon: PiggyBank,
      iconColor: 'text-emerald-500',
      bgColor: 'bg-gradient-to-br from-emerald-50 to-green-100',
      borderColor: 'border-emerald-200',
      trend: '+15%',
      description: 'Total raised'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="text-gray-600 mt-1">Welcome to your fundraising dashboard</p>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition transform hover:scale-105 shadow-sm disabled:opacity-50"
            >
              <RefreshCw size={16} className={`mr-2 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
          {statCardsData.map((card, idx) => (
            <div
              key={idx}
              className={`${card.bgColor} border ${card.borderColor} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${card.bgColor} bg-white/50`}>
                  <card.icon size={24} className={card.iconColor} />
                </div>
                <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  {card.trend}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{card.value}</h3>
              <p className="text-gray-700 font-medium mb-2">{card.title}</p>
              <p className="text-sm text-gray-500">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left Column - Recent Donations */}
          <div className="xl:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Monthly Progress</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {data.monthlyGoal > 0 ? Math.round((data.raisedThisMonth / data.monthlyGoal) * 100) : 0}%
                    </p>
                  </div>
                  <Target className="text-blue-500" size={24} />
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Avg. Donation</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ${data.recentDonations.length > 0 
                        ? Math.round(data.recentDonations.reduce((sum, d) => sum + d.amount, 0) / data.recentDonations.length).toLocaleString()
                        : '0'}
                    </p>
                  </div>
                  <Users className="text-green-500" size={24} />
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Success Rate</p>
                    <p className="text-2xl font-bold text-gray-900">94%</p>
                  </div>
                  <TrendingUp className="text-purple-500" size={24} />
                </div>
              </div>
            </div>

            {/* Recent Donations Container */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold text-gray-900">Recent Donations</h2>
                  <button className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium">
                    View All
                    <ArrowUpRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <RecentDonationsContainer />
              </div>
            </div>
          </div>

          {/* Right Column - Monthly Goal */}
          <div className="xl:col-span-1">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Monthly Goal Progress</h2>
              </div>
              <div className="p-6">
                <MonthlyGoalCard 
                  raised={data.raisedThisMonth} 
                  goal={data.monthlyGoal} 
                />
              </div>
            </div>

            {/* Additional Insights */}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white shadow-xl">
          <h2 className="text-2xl font-bold mb-2">Ready to make a bigger impact?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Start a new campaign today and reach more people with your cause.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/member/campaign/create">
                        <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition transform hover:scale-105">
              Create New Campaign
            </button>
            </Link>
            <button className="px-8 py-3 bg-transparent border border-white text-white font-semibold rounded-lg hover:bg-white/10 transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;