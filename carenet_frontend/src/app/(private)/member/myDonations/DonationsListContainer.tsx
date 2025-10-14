

"use client";
import React, { useEffect, useState } from "react";
import DonationsList from "./DonationsList"; 
import { DonationDetails } from "@/app/dto/common";
import { getMyAllDonation } from "@/app/client/anonymous/client";

const LoadingState = () => (
  <div className="p-8 text-center bg-white rounded-xl shadow-lg animate-pulse">
    <p className="text-xl font-semibold text-gray-600">Loading your donation history...</p>
    <div className="mt-4 h-6 w-1/4 mx-auto bg-blue-200 rounded"></div>
  </div>
);

const ErrorState = ({ message }: { message: string }) => (
  <div className="p-8 text-center bg-red-50 rounded-xl border border-red-300 shadow-lg">
    <p className="text-xl font-bold text-red-700">Error</p>
    <p className="text-gray-700 mt-2">Failed to load donations: {message}</p>
  </div>
);

export default function DonationsListContainer() {
  const [donations, setDonations] = useState<DonationDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchDonations() {
      try {
        const data = await getMyAllDonation();

        const sortedData = data.sort(
          (a, b) => new Date(b.donationDate).getTime() - new Date(a.donationDate).getTime()
        );
        setDonations(sortedData);
      } catch (err: any) {
        setError(err.message || "Could not connect to the server.");
      } finally {
        setLoading(false);
      }
    }

    fetchDonations();
  }, []);

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState message={error} />;
  }
  

  return <DonationsList donations={donations} />;
}