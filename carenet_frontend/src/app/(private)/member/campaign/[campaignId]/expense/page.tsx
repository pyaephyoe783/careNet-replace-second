// 📂 app/member/campaign/[campaignId]/page.tsx

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getExpenseEntryDto } from "@/app/client/anonymous/client";
import { ExpenseEntryDto } from "@/app/dto/common";

interface Props {
  params: { campaignId: string };
}

export default function CampaignDetailPage({ params }: Props) {
  const campaignId = Number(params.campaignId);

   const [expense, setExpense] = useState<ExpenseEntryDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [debugInfo, setDebugInfo] = useState<any>(null);
    const [expenseId, setExpenseId] = useState<number | null>(null);
  
    useEffect(() => {
      const fetchExpense = async () => {
        const data = await getExpenseEntryDto(campaignId);
        setExpense(data[0]);
        setExpenseId(data[0].id);
      };
      fetchExpense();
    }, [campaignId]);

 return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Campaign #{campaignId} Details
        </h1>

        {/* Campaign Details Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Campaign Information</h3>
              <div className="space-y-2">
                <p><span className="font-medium">Name:</span> Education for All</p>
                <p><span className="font-medium">Status:</span> <span className="text-green-600 font-semibold">Active</span></p>
                <p><span className="font-medium">Goal Amount:</span> 1,000,000 Ks</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Progress</h3>
              <div className="space-y-2">
                <p><span className="font-medium">Raised:</span> 650,000 Ks</p>
                <p><span className="font-medium">Remaining:</span> 350,000 Ks</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
                <p className="text-sm text-gray-600">65% completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <Link
            href={`/member/campaign/${campaignId}/expense/${expenseId}`}
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-2xl shadow-lg hover:bg-blue-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            View Expense Ledger
          </Link>

          <Link
            href={`/member/campaign/${campaignId}/edit`}
            className="inline-flex items-center px-6 py-3 bg-gray-600 text-white font-medium rounded-2xl shadow-lg hover:bg-gray-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit Campaign
          </Link>
        </div>
      </div>
    </div>
  );
}