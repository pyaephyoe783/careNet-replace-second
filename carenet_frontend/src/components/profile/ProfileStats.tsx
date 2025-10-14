import React from "react";
import { Heart, FolderKanban, PiggyBank } from "lucide-react";

const ProfileStats = () => {
  const stats = [
    { label: "Total Donations", value: "$2,340", icon: PiggyBank },
    { label: "Active Campaigns", value: "3", icon: FolderKanban },
    { label: "Hearts Earned", value: "120", icon: Heart },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
      {stats.map((s, i) => {
        const Icon = s.icon;
        return (
          <div
            key={i}
            className="flex flex-col items-center justify-center bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl shadow-sm border border-gray-100"
          >
            <Icon className="text-blue-600 mb-2" size={28} />
            <h3 className="text-2xl font-semibold">{s.value}</h3>
            <p className="text-gray-600">{s.label}</p>
          </div>
        );
      })}
    </div>
  );
};

export default ProfileStats;
