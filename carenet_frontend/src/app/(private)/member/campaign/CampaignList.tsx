// 📂 app/member/campaigns/CampaignListContainer.tsx

"use client";
import React, { useEffect, useState } from "react";
import { CampaignResult } from "@/app/dto/common";
import { getMyCampains } from "@/app/client/anonymous/client";
import Link from "next/link";
import MemberCampaignCard from "./MemberCampaignCard";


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

  // Header Stats Component
  const HeaderStats = () => (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My Campaigns</h1>
          <p className="text-gray-600 mt-1">Manage and track your fundraising campaigns</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-indigo-600">{campaigns.length}</div>
            <div className="text-sm text-gray-500">Total</div>
          </div>
          <Link
            href="/member/campaign/create"
            className="inline-flex items-center px-4 py-2 md:px-6 md:py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition transform hover:scale-105 shadow-md"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="hidden sm:inline">New Campaign</span>
            <span className="sm:hidden">New</span>
          </Link>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LoadingState />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ErrorState message={error} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header with Stats */}
        <HeaderStats />

        {/* Empty State */}
        {campaigns.length === 0 && <EmptyState />}

        {/* Campaigns Grid */}
        {campaigns.length > 0 && (
          <div className="space-y-6">
            {/* Mobile View - Stacked Cards */}
            <div className="block md:hidden space-y-4">
              {campaigns.map((campaign) => (
                <div key={campaign.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                  <MemberCampaignCard campaign={campaign} />
                </div>
              ))}
            </div>

            {/* Tablet and Desktop View - Grid */}
            <div className="hidden md:block">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {campaigns.map((campaign) => (
                  <div 
                    key={campaign.id} 
                    className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <MemberCampaignCard campaign={campaign} />
                  </div>
                ))}
              </div>
            </div>

            

            {/* Footer Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
                <div>
                  <p className="text-sm text-gray-500">Showing {campaigns.length} campaign{campaigns.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="flex space-x-6">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-green-600">
                      {campaigns.filter(c => c.status === 'ACTIVE').length}
                    </div>
                    <div className="text-xs text-gray-500">Active</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-blue-600">
                      {campaigns.filter(c => c.status === 'PENDING').length}
                    </div>
                    <div className="text-xs text-gray-500">Pending</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-600">
                      {campaigns.filter(c => c.status === 'COMPLETED').length}
                    </div>
                    <div className="text-xs text-gray-500">Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}