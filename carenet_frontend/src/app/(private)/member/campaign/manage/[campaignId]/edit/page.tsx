

import React from "react";

import { notFound } from "next/navigation";
import EditDetailsContainer from "./EditDetailsContainer";

export default function CampaignEditPage({ params }: { params: { campaignId: string } }) {
    
    const campaignId = Number(params.campaignId);


    if (isNaN(campaignId) || campaignId <= 0) {
        return notFound();
    }
    
    return (
        <main className="min-h-screen pt-10 pb-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">
                    Edit Campaign Details
                </h1>
                
    
                <EditDetailsContainer campaignId={campaignId} />
            </div>
        </main>
    );
}