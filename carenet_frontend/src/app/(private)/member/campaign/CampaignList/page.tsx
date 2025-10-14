// 📂 app/member/campaigns/CampaignListContainer.tsx

"use client";
import React, { useEffect, useState } from "react";
import { CampaignResult } from "@/app/dto/common";
import { getMyCampains } from "@/app/client/anonymous/client";
import Link from "next/link";
import MemberCampaignCard from "../MemberCampaignCard";

const LoadingState = () => (
  <div className="p-8 md:p-10 text-center bg-white rounded-2xl shadow-lg animate-pulse">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-12 h-12 bg-indigo-200 rounded-full animate-bounce"></div>
      <p className="text-lg md:text-xl font-semibold text-indigo-600">
        Loading your campaigns...
      </p>
      <p className="text-sm text-gray-500">Getting your campaign data ready</p>
    </div>
  </div>
);

const ErrorState = ({ message }: { message: string }) => (
  <div className="p-6 md:p-8 text-center bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl border border-red-200 shadow-lg">
    <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
      <span className="text-2xl">⚠️</span>
    </div>
    <p className="text-lg md:text-xl font-bold text-red-700 mb-2">Failed to Load Data</p>
    <p className="text-gray-600 mb-4">{message}</p>
    <button
      onClick={() => window.location.reload()}
      className="px-6 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition transform hover:scale-105"
    >
      Try Again
    </button>
  </div>
);

const EmptyState = () => (
  <div className="p-8 md:p-12 text-center border-2 border-dashed border-indigo-200 rounded-2xl bg-gradient-to-br from-white to-indigo-50 shadow-lg">
    <div className="max-w-md mx-auto">
      <div className="w-20 h-20 mx-auto mb-4 bg-indigo-100 rounded-full flex items-center justify-center">
        <span className="text-3xl">🎯</span>
      </div>
      <p className="text-xl md:text-2xl font-semibold text-gray-700 mb-3">
        No Campaigns Yet
      </p>
      <p className="text-gray-500 mb-6">
        Start your journey by creating your first campaign and make a difference!
      </p>
      <Link
        href="/member/campaigns/create"
        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-lg hover:from-indigo-700 hover:to-purple-700 transition transform hover:scale-105 shadow-lg"
      >
        <span>Create New Campaign</span>
        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </Link>
    </div>
  </div>
);

export default function CampaignListContainer() {
  const [campaigns, setCampaigns] = useState<CampaignResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCampaigns() {
      try {
        setLoading(true);
        const data = await getMyCampains();
        setCampaigns(data || []);
        setError(null);
      } catch (err: any) {
        console.error("Fetch Campaigns Error:", err);
        setError(
          err.response?.data?.message || err.message || "An error occurred while fetching your campaigns."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchCampaigns();
  }, []);

  const HeaderStats = () => {
    const total = campaigns.length;
    const active = campaigns.filter(c => c.status === "ACTIVE").length;
    const pending = campaigns.filter(c => c.status === "PENDING").length;
    const completed = campaigns.filter(c => c.status === "COMPLETED").length;

    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Campaigns</h1>
            <p className="text-gray-600 mt-1">Manage and track your fundraising campaigns</p>
          </div>
          <Link
            href="/member/campaigns/create"
            className="inline-flex items-center px-4 py-2 md:px-6 md:py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition transform hover:scale-105 shadow-md"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="hidden sm:inline">New Campaign</span>
            <span className="sm:hidden">New</span>
          </Link>
        </div>

        {/* Campaign Stats + Ledger Box */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campaign Summary Box */}
          <div className="border rounded-2xl p-5 bg-gradient-to-br from-indigo-50 to-white shadow-sm">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">📦 Campaign Summary</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-indigo-600">{total}</div>
                <div className="text-sm text-gray-500">Total</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{active}</div>
                <div className="text-sm text-gray-500">Active</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">{pending}</div>
                <div className="text-sm text-gray-500">Pending</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-700">{completed}</div>
                <div className="text-sm text-gray-500">Completed</div>
              </div>
            </div>
          </div>

          {/* Ledger Summary Box */}
          <div className="border rounded-2xl p-5 bg-gradient-to-br from-emerald-50 to-white shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-2">💰 Ledger Summary</h2>
              <p className="text-gray-600 text-sm">
                Review all your expense entries recorded under campaigns.
              </p>
            </div>

            <div className="mt-4">
              {campaigns.length > 0 ? (
                <Link
                  href={`/member/campaign/${campaigns[0].id}/expense`}
                  className="inline-flex items-center px-5 py-2 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                  View Ledger Entries
                </Link>
              ) : (
                <button
                  disabled
                  className="inline-flex items-center px-5 py-2 bg-gray-300 text-gray-600 font-medium rounded-lg cursor-not-allowed"
                >
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                  No Campaigns Yet
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Main render logic
  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (campaigns.length === 0) return <EmptyState />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <HeaderStats />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {campaigns.map((campaign) => (
          <MemberCampaignCard key={campaign.id} campaign={campaign} />
        ))}
      </div>
    </div>
  );
}