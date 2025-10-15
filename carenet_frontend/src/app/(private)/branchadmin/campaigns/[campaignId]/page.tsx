"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ApproveCampaign, getCampaignDetails } from "@/app/client/admin/admin";
import { CampaignDetails } from "@/app/dto/common";
import { Loader2, MapPin, Phone, Mail, Check } from "lucide-react";

export default function CampaignDetailsPage() {
  const params = useParams();
  const id = Number(params.campaignId);

  const [campaign, setCampaign] = useState<CampaignDetails>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const fetchCampaignDetails = async () => {
      try {
        const result = await getCampaignDetails(id);
        setCampaign(result);
      } catch (err) {
        setError("Failed to load campaign details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCampaignDetails();
  }, [id]);

  const handleApprove = async (id: number) => {
    if (!campaign) return;
    setPublishing(true);
    setSuccessMsg(null);

    try {
      await ApproveCampaign(id);
      // Update status locally
      setCampaign({
        ...campaign,
        status: "Approved",
      });
      setSuccessMsg("Campaign approved successfully!");
    } catch (err) {
      setError("Failed to approve campaign.");
    } finally {
      setPublishing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
      </div>
    );
  }

  if (error || !campaign) {
    return (
      <div className="flex justify-center items-center h-[80vh] text-gray-600">
        {error || "Campaign not found."}
      </div>
    );
  }

  // Format dates
  const startDate = new Date(campaign.startDate).toLocaleString();
  const endDate = new Date(campaign.endDate).toLocaleString();

  // Determine status style
  const statusClass =
    campaign.status === "Approved"
      ? "bg-green-100 text-green-700"
      : "bg-gray-100 text-gray-700";

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="space-y-2 border-b pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">{campaign.title}</h1>
          <p className="text-gray-600">{campaign.shortDescription}</p>

          <div className="flex flex-wrap gap-2 mt-2">
            <span
              className={`${statusClass} px-3 py-1 rounded-full text-sm flex items-center gap-1 ${campaign.status === 'PUBLISHED' && 'text-green-700 font-bold'}`}
            >
              {campaign.status === "PUBLISHED" && <Check size={14} />}
              <strong>Status:</strong> {campaign.status}
            </span>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
              <strong>Event Type:</strong> {campaign.eventType}
            </span>
            {campaign.isOrganization && (
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                <strong>Organization:</strong> {campaign.organizationName}
              </span>
            )}
          </div>

          {successMsg && (
            <p className="mt-2 text-green-600 font-medium">{successMsg}</p>
          )}
        </div>

        {/* Approve Button */}
        <div className="mt-4 sm:mt-0">
          <button
            onClick={() => handleApprove(campaign.id)}
            disabled={campaign.status === "PUBLISHED" || publishing}
            className={`px-4 py-2 rounded-lg shadow text-white transition ${
              campaign.status === "PULISHED" || publishing
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {publishing ? "Publishing..." : "Publish Campaign"}
          </button>
        </div>
      </div>

      {/* Images */}
      {campaign.imageUrls?.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {campaign.imageUrls.map((url, i) => (
            <img
              key={i}
              src={url}
              alt={`Campaign Image ${i + 1}`}
              className="rounded-2xl object-cover w-full h-64 shadow-sm"
            />
          ))}
        </div>
      )}

      {/* Details */}
      <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
        <p className="text-gray-700 whitespace-pre-line">{campaign.content}</p>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div>
            <p className="text-sm text-gray-500">Goal Amount</p>
            <p className="font-semibold">${campaign.goalAmount.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Current Amount</p>
            <p className="font-semibold">${campaign.currentAmount.toLocaleString()}</p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="pt-6 border-t">
          <h2 className="text-lg font-semibold mb-2">Contact Information</h2>
          <div className="space-y-1 text-gray-700">
            <p className="flex items-center gap-2">
              <MapPin size={16} /> {campaign.address}
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} /> {campaign.phone}
            </p>
            <p className="flex items-center gap-2">
              <Mail size={16} /> {campaign.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
