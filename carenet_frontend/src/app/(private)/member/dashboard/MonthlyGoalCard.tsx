import React from 'react';

interface MonthlyGoalCardProps {
  raised: number;
  goal: number;
}

const MonthlyGoalCard: React.FC<MonthlyGoalCardProps> = ({ raised, goal }) => {
  const percentage = goal > 0 ? Math.min((raised / goal) * 100, 100) : 0;

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Monthly Goal</h2>
      <div className="mb-2">
        <p className="text-sm text-gray-500">Raised: ${raised.toLocaleString()} / Goal: ${goal.toLocaleString()}</p>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div
          className="bg-emerald-500 h-4 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <p className="text-right text-sm text-gray-500 mt-1">{percentage.toFixed(0)}%</p>
    </div>
  );
};

export default MonthlyGoalCard;
