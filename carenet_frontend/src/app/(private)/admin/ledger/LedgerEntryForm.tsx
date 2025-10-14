// 📂 app/admin/ledger/LedgerEntryForm.tsx (Simplified for Campaign Manager Use)

"use client";

import React from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { DollarSign, Calendar, MessageSquare, Save } from "lucide-react";

interface LedgerEntryFormInputs {
  date: string; 
  amount: number; 
  remarks: string; 
}

// ✅ campaignId ကို Prop အနေနဲ့ လက်ခံရန်
interface Props {
    campaignId: number; 
}

export default function LedgerEntryForm({ campaignId }: Props) {
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting },
    reset 
  } = useForm<LedgerEntryFormInputs>();

  const onSubmit: SubmitHandler<LedgerEntryFormInputs> = async (data) => {
    try {
      // ⚠️ ဤနေရာတွင် Admin/Member API ကို ခေါ်ဆိုပြီး Ledger တွင် မှတ်တမ်းတင်ပါမည်။
      console.log("Submitting Ledger Entry for Campaign:", campaignId, data);
      
      const ledgerData = {
          ...data,
          campaignId: campaignId, // Prop မှ ရသော ID ကို ထည့်သွင်း
          // provider: 'MANUAL_ENTRY' or similar
      };
      
      // await adminLedgerEntryRequest(ledgerData); 

      await new Promise(resolve => setTimeout(resolve, 1500)); // Demo delay
      
      alert(`Manual Ledger Entry Saved for Campaign ${campaignId}! Amount: ${data.amount.toLocaleString()} MMK`);
      reset(); 
      
      // Successfully recorded လို့ ယူဆပြီး list refresh လုပ်ရန်
      window.location.reload(); 
      
    } catch (error) {
      console.error("Ledger entry failed:", error);
      alert("Error saving ledger entry. Please try again.");
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <p className="text-sm font-semibold text-indigo-600 mb-4">
          Campaign ID: {campaignId}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Date Input */}
        <div>
          <label htmlFor="date" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
            <Calendar size={18} /> Donation Date
          </label>
          <input
            id="date"
            type="date"
            defaultValue={new Date().toISOString().substring(0, 10)} 
            className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-1 focus:ring-green-500"
            {...register("date", { required: "Date is required." })}
          />
          {errors.date && (
            <p className="text-red-600 text-xs mt-1">{errors.date.message}</p>
          )}
        </div>

        {/* Amount Input */}
        <div>
          <label htmlFor="amount" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
            <DollarSign size={18} /> Amount (MMK)
          </label>
          <input
            id="amount"
            type="number"
            placeholder="e.g., 10000"
            step="any"
            className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-1 focus:ring-green-500 text-lg font-bold text-green-700"
            {...register("amount", { 
              required: "Amount is required.",
              valueAsNumber: true,
              min: { value: 1, message: "Amount must be greater than zero." }
            })}
          />
          {errors.amount && (
            <p className="text-red-600 text-xs mt-1">{errors.amount.message}</p>
          )}
        </div>
        
        {/* Remarks Input */}
        <div>
          <label htmlFor="remarks" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
            <MessageSquare size={18} /> Remarks / Source
          </label>
          <textarea
            id="remarks"
            rows={2}
            placeholder="e.g., Offline cash donation / Bank transfer from Donor X"
            className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-1 focus:ring-green-500"
            {...register("remarks", { required: "Remarks are required." })}
          ></textarea>
          {errors.remarks && (
            <p className="text-red-600 text-xs mt-1">{errors.remarks.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full p-3 mt-2 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            "Saving..." 
          ) : (
            <>
              <Save size={18} />
              Save Ledger Entry
            </>
          )}
        </button>
      </form>
    </div>
  );
}