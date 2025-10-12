import { Donation } from '@/app/store/useDashboardStore';
import React from 'react';
; // သင့် API Donation type နဲ့ adjust လုပ်ပါ

interface RecentDonationsListProps {
  donations: Donation[];
}

const RecentDonationsList: React.FC<RecentDonationsListProps> = ({ donations }) => {
  if (!donations.length) {
    return <div className="text-gray-500 p-4">No recent donations yet.</div>;
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-4">Recent Donations</h2>
      <ul>
        {donations.map((donation, idx) => (
          <li
            key={idx}
            className="flex justify-between py-2 border-b last:border-b-0"
          >
            <div>
              <p className="font-medium">{donation.title}</p>
              <p className="text-sm text-gray-500">{donation.date}</p>
            </div>
            <div className="text-right">
              <p className="font-medium">${donation.amount.toLocaleString()}</p>
              <p
                className={`text-sm ${
                  donation.status === 'Completed' ? 'text-green-500' : 'text-yellow-500'
                }`}
              >
                {donation.status}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentDonationsList;
