import { securedClient } from '@/app/client/instance';
import React, { useEffect, useState } from 'react';

interface MonthlyGoalCardProps {
  raised: number;
  goal: number;
}

export interface DonationDetails {
  id: number;
  campaignId: number;
  campaignName: string;
  categoryName: string;
  amount: number;
  donationDate: string;
}

export async function getDonationsReceived() {
  const client = securedClient();
  const response = await client.get("/member/campaign/amount");
  return response.data; 
}

export async function getMyAllDonation(): Promise<DonationDetails[]> {
  const client = securedClient();
  const response = await client.get("/member/donation/allDonations");
  return response.data;
}

const MonthlyGoalCard: React.FC<MonthlyGoalCardProps> = ({ raised, goal }) => {
  const [donations, setDonations] = useState<DonationDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  const percentage = goal > 0 ? Math.min((raised / goal) * 100, 100) : 0;

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        setLoading(true);
        const donationData = await getMyAllDonation();
        setDonations(donationData || []);
      } catch (error) {
        console.error('Failed to fetch donations:', error);
        setDonations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDonations();
  }, []);

  // Filter donations by time range
  const getFilteredDonations = () => {
    const now = new Date();
    const filtered = donations.filter(donation => {
      const donationDate = new Date(donation.donationDate);
      const diffTime = Math.abs(now.getTime() - donationDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      switch (timeRange) {
        case 'week':
          return diffDays <= 7;
        case 'month':
          return diffDays <= 30;
        case 'year':
          return diffDays <= 365;
        default:
          return true;
      }
    });
    return filtered;
  };

  // Calculate statistics
  const filteredDonations = getFilteredDonations();
  const totalRaised = filteredDonations.reduce((sum, donation) => sum + donation.amount, 0);
  const donationsCount = filteredDonations.length;
  const averageDonation = donationsCount > 0 ? totalRaised / donationsCount : 0;

  // Prepare data for charts
  const categoryData = filteredDonations.reduce((acc, donation) => {
    acc[donation.categoryName] = (acc[donation.categoryName] || 0) + donation.amount;
    return acc;
  }, {} as Record<string, number>);

  const campaignData = filteredDonations.reduce((acc, donation) => {
    acc[donation.campaignName] = (acc[donation.campaignName] || 0) + donation.amount;
    return acc;
  }, {} as Record<string, number>);

  // Weekly/Monthly trend data
  const getTrendData = () => {
    const trendData: Record<string, number> = {};
    
    filteredDonations.forEach(donation => {
      const date = new Date(donation.donationDate);
      let key: string;
      
      if (timeRange === 'week') {
        key = date.toLocaleDateString('en-US', { weekday: 'short' });
      } else if (timeRange === 'month') {
        key = `Week ${Math.ceil(date.getDate() / 7)}`;
      } else {
        key = date.toLocaleDateString('en-US', { month: 'short' });
      }
      
      trendData[key] = (trendData[key] || 0) + donation.amount;
    });
    
    return trendData;
  };

  const trendData = getTrendData();

  // Simple bar chart component
  const SimpleBarChart = ({ data, title, color = 'bg-blue-500' }: { data: Record<string, number>, title: string, color?: string }) => {
    const maxValue = Math.max(...Object.values(data));
    
    return (
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <div className="space-y-2">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="flex items-center">
              <span className="w-20 text-sm text-gray-600 truncate">{key}</span>
              <div className="flex-1 ml-2">
                <div className="flex justify-between text-xs mb-1">
                  <span>${value.toLocaleString()}</span>
                  <span>{maxValue > 0 ? ((value / maxValue) * 100).toFixed(0) : 0}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`${color} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${maxValue > 0 ? (value / maxValue) * 100 : 0}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Simple line chart component for trends
  const SimpleLineChart = ({ data, title }: { data: Record<string, number>, title: string }) => {
    const values = Object.values(data);
    const maxValue = Math.max(...values);
    const keys = Object.keys(data);
    
    return (
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <div className="h-40 relative">
          <div className="absolute inset-0 flex items-end space-x-1">
            {keys.map((key, index) => {
              const value = values[index];
              const height = maxValue > 0 ? (value / maxValue) * 100 : 0;
              return (
                <div key={key} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-3/4 bg-gradient-to-t from-blue-400 to-blue-600 rounded-t transition-all duration-500"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-gray-500 mt-1">{key}</span>
                  <span className="text-xs font-semibold">${Math.round(value).toLocaleString()}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-white p-4 rounded-lg shadow animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-200 rounded-full w-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main Goal Card */}
      {/* <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-2xl shadow-lg text-white">
        <h2 className="text-2xl font-bold mb-4">Monthly Fundraising Goal</h2>
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-blue-100">Raised This Month</p>
            <p className="text-3xl font-bold">${raised.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100">Monthly Goal</p>
            <p className="text-3xl font-bold">${goal.toLocaleString()}</p>
          </div>
        </div>
        <div className="w-full bg-blue-400 bg-opacity-50 rounded-full h-6 mb-2">
          <div
            className="bg-white h-6 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between text-sm">
          <span>{percentage.toFixed(1)}% Achieved</span>
          <span>${(goal - raised).toLocaleString()} to go</span>
        </div>
      </div> */}

      {/* Time Range Selector */}
      {/* <div className="bg-white p-4 rounded-lg shadow">
        <div className="flex space-x-2">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                timeRange === range
                  ? 'bg-blue-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div> */}

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <div className="text-2xl font-bold text-green-600">${totalRaised.toLocaleString()}</div>
          <div className="text-sm text-gray-500">Total Raised</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <div className="text-2xl font-bold text-blue-600">{donationsCount}</div>
          <div className="text-sm text-gray-500">Donations</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <div className="text-2xl font-bold text-purple-600">${averageDonation.toLocaleString()}</div>
          <div className="text-sm text-gray-500">Average Donation</div>
        </div>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* {Object.keys(trendData).length > 0 && (
          <SimpleLineChart 
            data={trendData} 
            title={`Donation Trends - ${timeRange.charAt(0).toUpperCase() + timeRange.slice(1)}`}
          />
        )} */}

 
        {Object.keys(categoryData).length > 0 && (
          <SimpleBarChart 
            data={categoryData} 
            title="Donations by Category"
            color="bg-green-500"
          />
        )}

      
        {Object.keys(campaignData).length > 0 && (
          <SimpleBarChart 
            data={campaignData} 
            title="Top Campaigns"
            color="bg-purple-500"
          />
        )}
      </div>

      {/* Recent Donations */}
      {filteredDonations.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Recent Donations</h3>
          <div className="space-y-3">
            {filteredDonations.slice(0, 5).map((donation) => (
              <div key={donation.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{donation.campaignName}</p>
                  <p className="text-sm text-gray-500">{donation.categoryName}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">${donation.amount.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(donation.donationDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MonthlyGoalCard;