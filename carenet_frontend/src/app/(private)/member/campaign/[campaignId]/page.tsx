import React from "react";
import CampaignDetailContainer from "./CampaignDetailContainer";
import { Link } from "lucide-react";


export default function CampaignDetailPage({ params }: { params: { campaignId: string } }) {
    const campaignId = Number(params.campaignId);


    if (isNaN(campaignId) || campaignId <= 0) {
        return (
            <div className="p-10 text-center text-red-600">
                Invalid Campaign ID provided.
            </div>
        );
    }
    
    return (
        <main className="min-h-screen pt-10 pb-20 bg-gray-50">
            <CampaignDetailContainer campaignId={campaignId} />
            <Link href={`/member/campaigns/${campaignId}/expenses`} className="inline-block px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition">View Ledger Details</Link>
            
        </main>
    );
}