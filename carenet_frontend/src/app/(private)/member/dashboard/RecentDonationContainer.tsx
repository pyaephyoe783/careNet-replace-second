"use client";

import React, { useEffect, useState } from "react";

import { DonationDetails, CampaignResult } from "@/app/dto/common";
import { getMyCampignDetails, getMyAllDonation } from "@/app/client/anonymous/client";
import RecentDonations from "./RecentDonations";


const LoadingCard = () => (
  <div className="bg-white shadow-md rounded-2xl overflow-hidden animate-pulse">
    <div className="relative h-40 bg-gray-200"></div>
    <div className="p-3 space-y-2">
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      <div className="h-3 bg-gray-200 rounded w-1/4"></div>
    </div>
  </div>
);

const ErrorMessage = ({ message }: { message: string }) => (
  <div className="col-span-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
    <p className="font-semibold">Error fetching data:</p>
    <p>{message}</p>
  </div>
);

export default function RecentDonationsContainer() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [allDonations, setAllDonations] = useState<DonationDetails[]>([]);
  const [allCampaigns, setAllCampaigns] = useState<CampaignResult[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const donationsData = await getMyAllDonation();
        setAllDonations(donationsData);

        const uniqueCampaignIds = Array.from(
          new Set(donationsData.map(d => d.campaignId).filter(id => id !== undefined && id !== null))
        );

        const campaignPromises = uniqueCampaignIds.map(id => getMyCampignDetails(id));
        const campaignResults = await Promise.all(campaignPromises);

        setAllCampaigns(campaignResults);
        
      } catch (err: any) {
        setError(err.message || "An unknown error occurred while loading donations.");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">✨ My Recent Donations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <LoadingCard /><LoadingCard /><LoadingCard /><LoadingCard />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">✨ My Recent Donations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <ErrorMessage message={error} />
        </div>
      </div>
    );
  }

  if (allDonations.length === 0) {
    return (
      <div className="p-4 text-center border-2 border-dashed border-gray-300 rounded-xl">
        <p className="text-lg text-gray-500">
            😢 You haven't made any donations recently.
        </p>
        <p className="text-sm text-blue-500 mt-1">
            Let's find a campaign to support!
        </p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">✨ My Recent Donations</h2>
      <RecentDonations donations={allDonations} campaigns={allCampaigns} />
    </div>
  );
}