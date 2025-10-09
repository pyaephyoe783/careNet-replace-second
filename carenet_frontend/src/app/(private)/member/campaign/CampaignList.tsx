"use client";

import React, { useEffect, useState } from "react";
import { Search, Filter, List, Loader, AlertTriangle, PlusCircle, Clock, DollarSign } from "lucide-react";
import { getMyCampains } from "@/app/client/anonymous/client";
 // သင့် API service

export interface CampaignResult {
  id: number;
  title: string;
  shortDescription: string;
  content: string;
  goalAmount: number;
  currentAmount: number;
  durationInDays: number;
  isOrganization: boolean;
  organizationName: string;
  address: string;
  phone: string;
  email: string;
  township: number;
  categoryIdList: number[];
  eventType: string;
  status: string;
  imageUrls: string[];
  startDate: string;
  endDate: string;
  createdBy: string;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(amount);

// --- Campaign Card Component ---
const MemberCampaignCard = ({ campaign }: { campaign: CampaignResult }) => {
  const progress = Math.round((campaign.currentAmount / campaign.goalAmount) * 100);

  return (
    <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden transform transition duration-300 hover:shadow-2xl hover:scale-[1.01]">
      <img
        src={campaign.imageUrls[0] || "https://placehold.co/600x400/3e4c5b/ffffff?text=CareNet"}
        alt={campaign.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-white leading-tight pr-4">{campaign.title}</h3>
          <span className="text-xs font-semibold px-3 py-1 rounded-full border bg-gray-500/20 text-gray-400 border-gray-500">
            {campaign.status}
          </span>
        </div>

        <div className="mb-4">
          <p className="text-sm text-gray-400 mb-1 font-medium">Progress: {progress}%</p>
          <div className="w-full bg-gray-700 rounded-full h-2.5">
            <div
              className="h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm text-gray-300 border-t border-gray-700 pt-4">
          <div className="flex items-center gap-2">
            <List size={18} className="text-teal-400" />
            <span className="font-medium">Category:</span>
            <span className="text-gray-300 truncate">{campaign.eventType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-amber-400" />
            <span className="font-medium">Deadline:</span>
            <span className="text-gray-300">{campaign.endDate}</span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <DollarSign size={18} className="text-indigo-400" />
            <span className="font-medium">Raised:</span>
            <span className="text-white font-semibold">{formatCurrency(campaign.currentAmount)}</span>
            <span className="text-gray-400">/ {formatCurrency(campaign.goalAmount)}</span>
          </div>
        </div>

        <div className="mt-6 flex justify-between gap-3">
          <button className="flex-1 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-150 text-sm">
            Manage
          </button>
          <button className="flex-1 py-2 bg-gray-700 text-gray-300 font-medium rounded-lg hover:bg-gray-600 transition duration-150 text-sm">
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main Campaign List Component ---
const CampaignList = () => {
  const [campaigns, setCampaigns] = useState<CampaignResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    const loadCampaigns = async () => {
      try {
        const data = await getMyCampains();
        setCampaigns(data || []);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to load campaigns.");
      } finally {
        setLoading(false);
      }
    };
    loadCampaigns();
  }, []);

  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-900 min-h-full">
      <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <List size={28} className="text-indigo-400" /> My Campaigns
        </h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white font-semibold rounded-full hover:bg-teal-700 transition duration-150 shadow-md">
          <PlusCircle size={20} /> Start New Campaign
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-gray-800 p-4 rounded-xl shadow-inner mb-8 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search by campaign title..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 bg-gray-700 border border-gray-600 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-200 placeholder-gray-400"
          />
        </div>
        <div className="relative">
          <Filter size={20} className="absolute left-3 top-3 text-gray-400 pointer-events-none" />
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="w-full md:w-48 p-3 pl-10 bg-gray-700 border border-gray-600 rounded-lg text-gray-200 appearance-none focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Draft">Draft</option>
            <option value="Suspended">Suspended</option>
          </select>
          <span className="absolute right-3 top-3 text-gray-400 pointer-events-none">▼</span>
        </div>
      </div>

      {loading && (
        <div className="text-center p-20 bg-gray-800 rounded-xl flex flex-col items-center justify-center">
          <Loader size={32} className="text-indigo-400 animate-spin mb-4" />
          <p className="text-xl text-gray-300">Loading Campaigns...</p>
        </div>
      )}

      {error && !loading && (
        <div className="text-center p-12 bg-red-900/50 border border-red-500 rounded-xl flex flex-col items-center">
          <AlertTriangle size={32} className="text-red-400 mb-4" />
          <p className="text-xl text-red-300">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredCampaigns.length > 0 ? (
              filteredCampaigns.map(c => <MemberCampaignCard key={c.id} campaign={c} />)
            ) : (
              <div className="md:col-span-2 xl:col-span-3 text-center p-12 bg-gray-800 rounded-xl">
                <p className="text-xl text-gray-400">No campaigns found.</p>
              </div>
            )}
          </div>

          <div className="mt-10 pt-4 border-t border-gray-700 text-center text-gray-500">
            <p>Total Campaigns: {campaigns.length} | Filter Results: {filteredCampaigns.length}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default CampaignList;