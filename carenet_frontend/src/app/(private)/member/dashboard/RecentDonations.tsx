"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CampaignResult, DonationDetails } from "@/app/dto/common";



interface DonationWithCampaign extends DonationDetails {
  campaign?: CampaignResult;
}

export default function RecentDonations({
  donations,
  campaigns,
}: {
  donations: DonationDetails[];
  campaigns: CampaignResult[];
}) {
  const [recent, setRecent] = useState<DonationWithCampaign[]>([]);

  useEffect(() => {
    const merged: DonationWithCampaign[] = donations
      .sort(
        (a, b) =>
          new Date(b.donationDate).getTime() -
          new Date(a.donationDate).getTime()
      )
      .slice(0, 4)
      .map(d => ({
        ...d,
        campaign: campaigns.find(c => c.id === d.campaignId),
      }));

    setRecent(merged);
  }, [donations, campaigns]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
      {recent.map(d => (
        <div 
            key={d.id} 
            className="bg-white shadow-xl rounded-2xl overflow-hidden 
                       hover:shadow-2xl transition-shadow duration-300 transform hover:scale-[1.02] cursor-pointer"
        >
          <div className="relative h-40">
            <Image
              src={d.campaign?.imageUrls[0] || "/placeholder.jpg"}
              alt={d.campaign?.title || "Campaign"}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-4">
            <h3 className="text-lg font-bold text-gray-800 truncate mb-1">{d.campaign?.title || "N/A"}</h3>
            <p className="text-base font-semibold text-blue-600">
                {d.amount.toLocaleString()} MMK
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Date: {new Date(d.donationDate).toLocaleDateString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}