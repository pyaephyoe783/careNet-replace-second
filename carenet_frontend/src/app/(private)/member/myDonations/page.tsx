// 📂 app/member/donations/page.tsx (Final page file)

import React from "react";
import DonationsListContainer from "./DonationsListContainer";

export default function MyDonationsPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6 border-b pb-2">
        My Donation History 🧾
      </h1>
      
      {/* Container Component ကို ခေါ်ယူခြင်း */}
      <DonationsListContainer />
    </div>
  );
}