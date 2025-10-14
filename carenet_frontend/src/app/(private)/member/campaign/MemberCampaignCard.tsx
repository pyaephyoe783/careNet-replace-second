"use client";
import React, { useEffect } from 'react';
import Link from 'next/link';
import { MemberCampaignCardProps } from "@/app/dto/common";
import { BarChart3, Edit } from 'lucide-react';
import { getLedgerByCampaignId } from '@/app/client/anonymous/client';

const MemberCampaignCard: React.FC<MemberCampaignCardProps> = ({ campaign }) => {
    // const manageUrl = `/member/campaign/manage/${campaign.id}`;
    const [ ledgerId, setLedgerId ] = React.useState<number>(0);

    const fetchLedgerId = async () => {
      const response = await getLedgerByCampaignId(campaign.id!);
      setLedgerId(response.id);  
    }

    useEffect(() => {
      fetchLedgerId();
    }, []);

    const progress = 
        campaign.goalAmount > 0
            ? Math.min((campaign.currentAmount / campaign.goalAmount) * 100, 100)
            : 0;
    const progressColor = progress >= 100 ? "bg-green-500" : "bg-indigo-500";

    return (
        <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden transform transition duration-300 hover:shadow-2xl hover:scale-[1.01]">
            <div className="relative w-full h-44 bg-gray-100">
                <img
                    src={campaign.imageUrls?.[0] ?? "https://placehold.co/600x400/f0f4f8/94a3b8?text=No+Image"}
                    alt={campaign.title}
                    className="w-full h-full object-cover"
                />
                <span className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full shadow-md ${
                    campaign.status === "ACTIVE" ? "bg-green-500 text-white" : 
                    campaign.status === "PENDING" ? "bg-yellow-500 text-black" : 
                    "bg-gray-500 text-white"
                }`}>
                    {campaign.status}
                </span>
            </div>

            <div className="p-5">
                <h3 className="text-xl font-extrabold text-gray-900 leading-snug mb-3">{campaign.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{campaign.shortDescription}</p>

                <div className="mb-4">
                    <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
                        <span>Raised: {campaign.currentAmount.toLocaleString()} MMK</span>
                        <span>Goal: {campaign.goalAmount.toLocaleString()} MMK</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full">
                        <div className={`h-2 ${progressColor} rounded-full transition-all duration-500`} style={{ width: `${progress}%` }} />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{progress.toFixed(1)}% Reached</p>
                </div>

                <div className="mt-5 flex justify-between gap-3">
                    {/* Edit Campaign */}
                    <Link 
                        href={`/member/campaign/manage/${campaign.id}/edit`} 
                        className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition duration-150 text-sm text-center flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                    >
                        <Edit size={16}/> Edit Details
                    </Link>

                    {/* Go to Ledger Create Page */}
                    <Link 
                        href={`/member/campaign/manage/${campaign.id}/ledger/${ledgerId}`} 
                        className="flex-1 py-3 bg-gray-100 text-gray-800 font-bold border border-gray-300 rounded-xl hover:bg-gray-200 transition duration-150 text-sm text-center flex items-center justify-center gap-2 shadow-sm"
                    >
                        <BarChart3 size={16}/> Add New Ledger Entry
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default MemberCampaignCard;
