"use client";

import { useParams, useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { donateCampaign } from "@/app/client/anonymous/client";
import { DonationForm } from "@/app/dto/common";

const DonateFormPage = () => {
  const params = useParams();
  const campaignId = Number(params.campaignId);

  const [amount, setAmount] = useState<number>(0);
  const [message, setMessage] = useState<string>("");
  const [provider, setProvider] = useState<string>("Anonymous");
  const router = useRouter();

  const handleDonate = async () => {
    try {
      const form: DonationForm = {
        campaignId,
        provider,
        amount,
        message,
      };
      await donateCampaign(form);
      alert("✅ Donation successful!");
      setAmount(0);
      setMessage("");
      router.back(); // Go back to the previous page
    } catch (err) {
      console.error(err);
      alert("❌ Donation failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-xl shadow-lg space-y-4">
      <h2 className="text-2xl font-bold text-center">Donate to Campaign #{campaignId}</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={provider}
        onChange={(e) => setProvider(e.target.value)}
        className="w-full p-3 border rounded-lg"
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="w-full p-3 border rounded-lg"
      />

      <textarea
        placeholder="Message (optional)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full p-3 border rounded-lg"
      />

      <button
        onClick={handleDonate}
        className="w-full p-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
      >
        Donate
      </button>
    </div>
  );
};

export default DonateFormPage;