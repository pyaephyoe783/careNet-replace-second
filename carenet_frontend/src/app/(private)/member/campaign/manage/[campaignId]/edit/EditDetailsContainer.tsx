// 📂 app/member/campaigns/manage/[campaignId]/edit/EditDetailsContainer.tsx

"use client";
import { getMyCampignDetails } from "@/app/client/anonymous/client";
import { CampaignResult } from "@/app/dto/common";
import React, { useEffect, useState } from "react";
import EditDetailsForm from "./EditDetailsForm";
import CampaignEditFormNew from "./EditDeailsFormNew";


const LoadingState = () => (
    <div className="p-10 text-center bg-white rounded-xl shadow-xl animate-pulse min-h-[500px]">
        <p className="text-xl font-semibold text-indigo-600">Loading Campaign Details for Editing...</p>
        <div className="mt-8 space-y-4">
            <div className="h-4 bg-gray-100 rounded w-full"></div>
            <div className="h-4 bg-gray-100 rounded w-5/6"></div>
        </div>
    </div>
);

const ErrorState = ({ message }: { message: string }) => (
    <div className="p-10 text-center bg-red-50 rounded-xl border border-red-300 shadow-xl min-h-[500px]">
        <p className="text-xl font-bold text-red-700">⚠️ Error</p>
        <p className="text-gray-700 mt-2">Failed to load campaign data: {message}</p>
    </div>
);


export default function EditDetailsContainer({ campaignId }: { campaignId: number }) {
    const [campaign, setCampaign] = useState<CampaignResult | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchDetails() {
            try {
                setLoading(true);
              const data = await getMyCampignDetails(campaignId); 
                setCampaign(data);
            } catch (err: any) {
                setError(err.message || "Could not retrieve campaign details.");
            } finally {
                setLoading(false);
            }
        }

        fetchDetails();
    }, [campaignId]);

    if (loading) {
        return <LoadingState />;
    }

    if (error) {
        return <ErrorState message={error} />;
    }
    
    if (!campaign) {
        return <ErrorState message="Campaign not found or access denied." />;
    }

    return <CampaignEditFormNew campaign={campaign} />;
}