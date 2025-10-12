"use client";
import React, { useEffect, useState } from 'react';
import { Users, DollarSign, CheckCircle } from 'lucide-react';
import { getCompleteTask, getMemberAmount, getTotalAmount } from '@/app/client/anonymous/client';

// Mock Data for statistics
const HeroStats = () => {
  const [statsData, setStatsData] = useState([
    { icon: Users, value: "-", label: "Supporters", color: "text-gray-300" },
    { icon: DollarSign, value: "-", label: "Total Funds Raised", color: "text-gray-200" },
    { icon: CheckCircle, value: "-", label: "Projects Completed", color: "text-white" },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      const members = await getMemberAmount();
      const total = await getTotalAmount();
      const complete = await getCompleteTask();

      setStatsData([
        { icon: Users, value: members.toLocaleString(), label: "Supporters", color: "text-gray-300" },
        { icon: DollarSign, value: `${total.toLocaleString()}`, label: "Total Funds Raised", color: "text-gray-200" },
        { icon: CheckCircle, value: complete.toLocaleString(), label: "Projects Completed", color: "text-white" },
      ]);
    };

    fetchStats();
  }, []);

  return (
    <div className="mt-12 w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-3xl backdrop-blur-xl bg-gray-900/40 border border-white/20 shadow-2xl max-w-4xl mx-auto">
        {statsData.map((stat, index) => (
          <div key={index} className="flex flex-col items-center justify-center p-3 text-center">
            <stat.icon size={36} className={`${stat.color} mb-2 drop-shadow-md`} />
            <p className="text-3xl font-extrabold text-white leading-none drop-shadow-lg">{stat.value}</p>
            <p className="text-sm font-medium text-gray-300 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroStats;
