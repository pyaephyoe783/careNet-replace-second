'use client'

import { getActiveUser, getAllBranchAdmin, getMemberAmount, getTotalAmount } from "@/app/client/anonymous/client";
import { useEffect, useState, useMemo, useCallback, JSX } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer, CartesianGrid } from 'recharts';
import { FiUsers, FiUserCheck, FiBriefcase, FiDollarSign, FiLoader, FiTrendingUp } from 'react-icons/fi';
import { getAllCategories, getUnreadNotification } from "@/app/client/admin/admin";

// --- Constants & Helper Functions ---

// Define a stable, visually distinct color palette for the Pie Chart
const PIE_COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#EC4899', '#84CC16', '#A855F7'];

// Map of stat titles to professional icons
const STAT_ICONS: { [key: string]: JSX.Element } = {
  "Total Users": <FiUsers className="w-6 h-6 text-indigo-500" />,
  "Active Users": <FiUserCheck className="w-6 h-6 text-green-500" />,
  "Branch Admin": <FiBriefcase className="w-6 h-6 text-blue-500" />,
  "Total Revenue": <FiDollarSign className="w-6 h-6 text-yellow-500" />,
};

// --- Custom Components for Cleanliness ---

// Component for the individual status cards
const StatCard = ({ title, value, icon, isLoading }: { title: string; value: string; icon: JSX.Element; isLoading: boolean }) => (
  <div className="p-6 bg-white dark:bg-gray-800 shadow-xl rounded-xl border border-gray-100 dark:border-gray-700/50 transform hover:scale-[1.01] transition-all duration-300">
    <div className="flex justify-between items-start mb-3">
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">{title}</p>
      <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-700">{icon}</div>
    </div>
    
    <div className="flex items-end">
      {isLoading ? (
        <FiLoader className="w-7 h-7 text-indigo-400 animate-spin mr-2" />
      ) : (
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-none">
          {value}
        </h2>
      )}
      {/* Change/Trend Placeholder can be added here if the data included it */}
    </div>
  </div>
);

// --- Main Dashboard Component ---

export default function DashboardPage() {
  const [stats, setStats] = useState([
    { title: "Total Users", value: "-", positive: true, icon: STAT_ICONS["Total Users"] },
    { title: "Active Users", value: "-", positive: true, icon: STAT_ICONS["Active Users"] },
    { title: "Branch Admin", value: "-", positive: true, icon: STAT_ICONS["Branch Admin"] },
    { title: "Total Revenue", value: "-", positive: true, icon: STAT_ICONS["Total Revenue"] },
  ]);
  const [categoryData, setCategoryData] = useState<any[]>([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingCategory, setLoadingCategory] = useState(true);

  // --- Data Fetching Logic ---

  // 1. Fetching numerical statistics
  useEffect(() => {
    const fetchNumericalStats = async () => {
      setLoadingStats(true);
      try {
        // Fetch all data concurrently for better performance
        const [totalUser, activeUser, totalBranchAdmin, totalRevenue] = await Promise.all([
            getMemberAmount(),
            getActiveUser(),
            getAllBranchAdmin(),
            getTotalAmount(),
        ]);

        // Update stats with real fetched data
        setStats([
          {
            title: "Total Users",
            value: totalUser?.toLocaleString() ?? "0",
            positive: true,
            icon: STAT_ICONS["Total Users"]
          },
          {
            title: "Active Users",
            value: activeUser?.toLocaleString() ?? "0",
            positive: true,
            icon: STAT_ICONS["Active Users"]
          },
          {
            title: "Branch Admin",
            value: totalBranchAdmin?.toLocaleString() ?? "0",
            positive: true,
            icon: STAT_ICONS["Branch Admin"]
          },
          {
            title: "Total Revenue",
            value: `$${Number(totalRevenue || 0).toLocaleString()}`,
            positive: true,
            icon: STAT_ICONS["Total Revenue"]
          },
        ]);
      } catch (error) {
        console.error("Error fetching numerical stats:", error);
      } finally {
        setLoadingStats(false);
      }
    };

    fetchNumericalStats();
  }, []);

  // 2. Fetching category-based statistics
  useEffect(() => {
    const fetchCategoryStats = async () => {
      setLoadingCategory(true);
      try {
        const res = await getAllCategories();
        // Ensure data is mapped correctly for recharts
        setCategoryData(res || []);
      } catch (error) {
        console.error("Error fetching category stats:", error);
      } finally {
        setLoadingCategory(false);
      }
    };
    fetchCategoryStats();
  }, []);

  // Prepare Pie Chart Data: Calculate the percentage contribution of totalDonation for each category
  const pieChartData = useMemo(() => {
    const totalDonationSum = categoryData.reduce((sum, item) => sum + item.totalDonation, 0);

    return categoryData.map(item => ({
        name: item.categoryName,
        value: item.totalDonation,
        percentage: totalDonationSum > 0 ? ((item.totalDonation / totalDonationSum) * 100).toFixed(1) : 0,
    }));
  }, [categoryData]);


  // Custom Tooltip for the Pie Chart
  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg text-sm text-gray-900 dark:text-gray-100">
          <p className="font-semibold text-indigo-500">{`${payload[0].name}`}</p>
          <p className="text-gray-600 dark:text-gray-300">{`Revenue: $${payload[0].value.toLocaleString()}`}</p>
          <p className="text-gray-600 dark:text-gray-300">{`Share: ${payload[0].payload.percentage}%`}</p>
        </div>
      );
    }
    return null;
  };

  // --- Render ---
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6 md:p-10 transition-colors duration-300">
      
      {/* Dashboard Header */}
      <header className="mb-8 md:mb-12 border-b-2 border-indigo-600/10 pb-4">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
            <FiTrendingUp className="w-8 h-8 text-indigo-600" />
            Executive Dashboard
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">
          Real-time performance metrics and deep insights.
        </p>
      </header>

      {/* --- Section 1: Key Performance Indicators (KPIs) --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((item, i) => (
          <StatCard
            key={i}
            title={item.title}
            value={item.value}
            icon={item.icon}
            isLoading={loadingStats}
          />
        ))}
      </div>
      
      {/* --- Section 2: Campaign and Donation Analysis --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sub-Section 2.1: Revenue Distribution (Pie Chart) */}
        <div className="lg:col-span-1 bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6 border border-gray-100 dark:border-gray-700/50">
          <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white border-b pb-2">
            Revenue Share by Category
          </h2>
            {loadingCategory ? (
                <div className="h-72 flex items-center justify-center text-indigo-500">
                    <FiLoader className="w-6 h-6 animate-spin" />
                </div>
            ) : categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={pieChartData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            fill="#8884d8"
                            paddingAngle={5}
                            isAnimationActive={true}
                            labelLine={false}
                            label={({ name, percentage }) => `${name} (${percentage}%)`}
                        >
                            {pieChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomPieTooltip />} />
                        <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" wrapperStyle={{ paddingLeft: '20px' }} />
                    </PieChart>
                </ResponsiveContainer>
            ) : (
                <div className="h-72 flex items-center justify-center text-gray-500">
                    No category data available to display revenue share.
                </div>
            )}
        </div>
        
        {/* Sub-Section 2.2: Campaign vs Donation (Bar Chart) */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 shadow-xl rounded-xl p-6 border border-gray-100 dark:border-gray-700/50">
          <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white border-b pb-2">
            Campaign Count & Total Donations
          </h2>

            {loadingCategory ? (
                <div className="h-72 flex items-center justify-center text-indigo-500">
                    <FiLoader className="w-6 h-6 animate-spin" />
                </div>
            ) : categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={categoryData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis dataKey="categoryName" stroke="#374151" className="text-xs" />
                        <YAxis yAxisId="campaign" orientation="left" stroke="#4F46E5" className="text-xs" />
                        <YAxis yAxisId="donation" orientation="right" stroke="#10B981" domain={[0, 'auto']} tickFormatter={(value) => `$${value.toLocaleString()}`} className="text-xs" />
                        <Tooltip 
                            formatter={(value, name) => [
                                name === 'Total Donations ($)' ? `$${Number(value).toLocaleString()}` : value.toLocaleString(), 
                                name
                            ]}
                            contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Legend iconType="square" wrapperStyle={{ paddingTop: '10px' }} />
                        <Bar yAxisId="campaign" dataKey="campaignCount" fill="#4F46E5" name="Campaign Count" radius={[4, 4, 0, 0]} />
                        <Bar yAxisId="donation" dataKey="totalDonation" fill="#10B981" name="Total Donations ($)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                <div className="h-72 flex items-center justify-center text-gray-500">
                    No category data available to generate charts.
                </div>
            )}
        </div>
      </div>
    </div>
  );
}