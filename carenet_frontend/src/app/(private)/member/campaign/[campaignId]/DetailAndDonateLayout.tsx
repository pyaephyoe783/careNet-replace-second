// 📂 app/campaign/[campaignId]/DetailAndDonateLayout.tsx

"use client";
import React from "react";
import Image from "next/image";
import { CampaignResult } from "@/app/dto/common";

import { Calendar, DollarSign, Home, User, Clock } from 'lucide-react';
import DonateForm from "./DonateForm";

interface Props {
  campaign: CampaignResult;
}

export default function DetailAndDonateLayout({ campaign }: Props) {
    const progress = Math.min((campaign.currentAmount / campaign.goalAmount) * 100, 100);
    const progressColor = progress >= 100 ? "bg-green-500" : "bg-blue-500";
    
    return (
        <div className="max-w-7xl mx-auto p-6">
            <div className="flex flex-col lg:flex-row gap-8">
                
                {/* 1. Campaign Details Area (70% Width on Large Screens) */}
                <div className="lg:w-7/12 xl:w-8/12 space-y-8">
                    
                    {/* Header Section */}
                    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                        <h1 className="text-4xl font-extrabold text-gray-900 mb-3">{campaign.title}</h1>
                        <p className="text-xl text-gray-600 font-medium">{campaign.shortDescription}</p>
                    </div>

                    {/* Main Image */}
                    {campaign.imageUrls && campaign.imageUrls.length > 0 && (
                        <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src={`http://10.10.4.252:8080${campaign.imageUrls[0]}`}
                                alt={campaign.title}
                                fill
                                className="object-cover"
                                unoptimized
                            />
                        </div>
                    )}

                    {/* Progress and Summary */}
                    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">Funding Progress</h3>
                        <div className="mb-4">
                            <div className="w-full h-4 bg-gray-200 rounded-full">
                                <div
                                    className={`h-4 ${progressColor} rounded-full transition-all duration-700`}
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                        <div className="flex justify-between text-lg font-bold">
                            <span className="text-green-600">
                                ${campaign.currentAmount.toLocaleString()} Raised
                            </span>
                            <span className="text-gray-500">
                                Goal: ${campaign.goalAmount.toLocaleString()}
                            </span>
                        </div>
                    </div>
                    
        
                    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 prose max-w-none">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">Full Story</h3>
                 
                        <div dangerouslySetInnerHTML={{ __html: campaign.content }} />
                    </div>

                    <div className="mt-10">
         
                        <div className="p-5 bg-blue-50 border-l-4 border-blue-400 rounded-lg">
                            <p className="font-semibold text-blue-800">
                                 
                            </p>
 
                        </div>
                    </div>

                </div>

 
                <div className="lg:w-5/12 xl:w-4/12 sticky top-20 h-fit">
                    <DonateForm campaignId={campaign.id} goalAmount={campaign.goalAmount} currentAmount={campaign.currentAmount} />
                </div>

            </div>
        </div>
    );
}