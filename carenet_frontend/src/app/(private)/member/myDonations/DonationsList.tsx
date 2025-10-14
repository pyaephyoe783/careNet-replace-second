// 📂 app/member/donations/DonationsList.tsx

"use client";
import React from "react";
import { DonationDetails } from "@/app/dto/common"; 

export default function DonationsList({ donations }: { donations: DonationDetails[] }) {
    console.log(donations);
  if (donations.length === 0) {
    return (
      <div className="p-10 text-center border-2 border-dashed border-gray-300 rounded-xl bg-white shadow-md">
        <p className="text-xl font-semibold text-gray-600">
          Looks like you haven't made any donations yet. 😔
        </p>
        <p className="text-blue-500 mt-2">
          Start supporting a cause today!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-blue-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">
                Campaign
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">
                Category
              </th>

              <th className="px-6 py-4 text-right text-sm font-bold text-gray-600 uppercase tracking-wider">
                Amount (MMK)
              </th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-600 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {donations.map((d) => (
              <tr key={d.id} className="hover:bg-blue-50 transition-colors duration-200">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {new Date(d.donationDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                  {d.campaignName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                  {d.categoryName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-base font-bold text-green-700">
                  {d.amount.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Completed
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}