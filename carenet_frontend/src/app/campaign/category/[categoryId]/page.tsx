"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { CampaignResult } from "@/app/dto/common";
import { getAllCampaignByCategory } from "@/app/client/anonymous/client";
import Link from "next/link";

const CategoryCampaignsPage = () => {
  const params = useParams();
  const categoryId = Number(params.categoryId);

  const [campaigns, setCampaigns] = useState<CampaignResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setLoading(true);
        const data = await getAllCampaignByCategory(categoryId);
        setCampaigns(data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load campaigns");
      } finally {
        setLoading(false);
      }
    };

    fetchCampaigns();
  }, [categoryId]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-red-600 text-center mt-10">{error}</p>;
  if (campaigns.length === 0)
    return (
      <p className="text-center text-gray-500 mt-10">No campaigns found.</p>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {campaigns.map((campaign) => {
        const progress =
          campaign.goalAmount > 0
            ? Math.min(
                (campaign.currentAmount / campaign.goalAmount) * 100,
                100
              )
            : 0;

        return (
          <div
            key={campaign.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col relative"
          >
            {/* Event Type Badge */}
            <span
              className={`absolute top-3 left-3 text-white text-xs font-bold px-2 py-1 rounded-md z-10 ${
                campaign.eventType === "URGENT" ? "bg-red-600" : "bg-green-600"
              }`}
            >
              {campaign.eventType}
            </span>

            {/* Image */}
            {campaign.imageUrls && campaign.imageUrls.length > 0 ? (
              <div className="relative w-full h-48">
                <Image
                  src={`http://10.36.219.214:8080${campaign.imageUrls[0]}`}
                  alt={campaign.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 text-4xl font-bold">
                  {campaign.title.charAt(0).toUpperCase()}
                </span>
              </div>
            )}

            {/* Content */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {campaign.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {campaign.shortDescription}
                </p>

                {/* Goal Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm font-medium text-gray-700 mb-1">
                    <span>${campaign.currentAmount.toLocaleString()}</span>
                    <span>${campaign.goalAmount.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full">
                    <div
                      className="h-3 bg-blue-500 rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Donate Button */}
              <Link
                href={`/donate/${campaign.id}`} // ✅ click → donate page
                className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-center inline-block transition-colors"
              >
                Donate
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CategoryCampaignsPage;
