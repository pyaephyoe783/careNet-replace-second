import React from 'react';
import { LucideIcon, HandCoins } from 'lucide-react';
import { DashboardStoreType } from '@/app/store/useDashboardStore';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  iconColor: string;
}

// ✅ Function now typed
export const getStatCardsData = (store: DashboardStoreType) => [
  {
    title: 'Total Donated',
    value: `$${store.totalDonated.toLocaleString()}`,
    icon: HandCoins,
    iconColor: 'text-rose-500',
  },
];

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, iconColor }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-center pb-2">
        <h3 className="text-sm font-medium text-gray-500">{title}</h3>
        <Icon size={18} className={iconColor} />
      </div>
      <div className="text-3xl font-bold text-gray-800">{value}</div>
    </div>
  );
};

export default StatCard;
