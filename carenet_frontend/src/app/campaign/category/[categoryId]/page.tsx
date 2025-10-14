"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { CampaignResult } from "@/app/dto/common";
import { getAllCampaignByCategory } from "@/app/client/anonymous/client";
import Link from "next/link";
import { Heart, TrendingUp, AlertTriangle } from "lucide-react"; // Icon များ ထပ်ထည့်ခြင်း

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
        setError("Failed to load campaigns");
      } finally {
        setLoading(false);
      }
    };

    if (categoryId) {
        fetchCampaigns();
    }
  }, [categoryId]);

  if (loading) return <p className="text-center mt-10 p-10 text-lg font-medium text-blue-600">Campaigns are loading...</p>;
  if (error) return <p className="text-red-600 text-center mt-10 p-10 text-lg font-medium">⚠️ Error: {error}</p>;
  if (campaigns.length === 0)
    return (
      <div className="p-10 text-center border-2 border-dashed border-gray-300 rounded-xl max-w-4xl mx-auto mt-10">
        <p className="text-xl text-gray-500 font-semibold">
            No campaigns found in this category. 😔
        </p>
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6 max-w-7xl mx-auto">
      {campaigns.map((campaign) => {
        const progress =
          campaign.goalAmount > 0
            ? Math.min(
                (campaign.currentAmount / campaign.goalAmount) * 100,
                100
              )
            : 0;
        
        // Progress Bar အရောင်အတွက် Dynamic Color
        const progressBarColor = progress >= 100 ? "bg-green-500" : "bg-blue-500";
        const progressTextColor = progress >= 100 ? "text-green-600" : "text-blue-600";

        return (
          // Card Container (ပိုမိုခေတ်မီသော Effect များ)
          <div
            key={campaign.id}
            className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col transform hover:scale-[1.02] relative border border-gray-100"
          >
            {/* Event Type Badge */}
            <span
              className={`absolute top-3 right-3 text-white text-xs font-bold px-3 py-1 rounded-full z-10 shadow-md flex items-center gap-1 ${
                campaign.eventType === "URGENT" ? "bg-red-600 animate-pulse" : "bg-purple-600"
              }`}
            >
                {campaign.eventType === "URGENT" ? <AlertTriangle size={14} /> : <TrendingUp size={14} />}
                {campaign.eventType}
            </span>

            {/* Image */}
            {campaign.imageUrls && campaign.imageUrls.length > 0 ? (
              <div className="relative w-full h-52">
                <Image
                  src={`http://10.10.2.137:8080${campaign.imageUrls[0]}`}
                  alt={campaign.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                />
              </div>
            ) : (
              <div className="w-full h-52 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <Heart size={60} className="text-gray-400 opacity-50" />
              </div>
            )}

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">
                  {campaign.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-3">
                  {campaign.shortDescription}
                </p>

                {/* Goal Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm font-semibold text-gray-700 mb-1">
                    <span className={progressTextColor}>
                        {progress.toFixed(0)}% Reached
                    </span>
                    <span>Goal: ${campaign.goalAmount.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div
                      className={`h-2 ${progressBarColor} rounded-full transition-all duration-700`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                      Raised: ${campaign.currentAmount.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* View/Donate Link (Button Effect ပိုကောင်းအောင်) */}
              <Link
                href={`/member/campaign/${campaign.id}`} 
                className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-center inline-block transition-all duration-200 shadow-md hover:shadow-lg focus:ring-4 focus:ring-blue-300"
              >
                View Campaign & Donate
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CategoryCampaignsPage;