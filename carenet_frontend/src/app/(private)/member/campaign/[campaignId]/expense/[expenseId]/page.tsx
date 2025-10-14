// 📂 app/member/campaign/[campaignId]/expense/[expenseId]/page.tsx

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ExpenseEntryDto } from "@/app/dto/common";
import { getExpenseEntryDto } from "@/app/client/anonymous/client";

interface Props {
  params: {
    campaignId: string;
    expenseId: string;
  };
}

export default function ExpenseDetailPage({ params }: Props) {
  const campaignId = Number(params.campaignId);
  const expenseId = Number(params.expenseId);
  const [expense, setExpense] = useState<ExpenseEntryDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<any>(null);

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        setLoading(true);
        console.log("🔄 Fetching expenses for campaign:", campaignId);
        console.log("🔍 Looking for expense ID:", expenseId);
        
        const data = await getExpenseEntryDto(campaignId);
        console.log("📦 API Response Data:", data);
        
        // Debug information
        setDebugInfo({
          campaignId,
          expenseId,
          totalExpenses: data.length,
          expenseIds: data.map(e => e.id),
          foundExpense: data.find(e => e.id === expenseId)
        });

        const found = data.find((e) => e.id === expenseId);
        console.log("✅ Found Expense:", found);
        
        setExpense(found || null);
        setError(null);
      } catch (error) {
        console.error("❌ Error fetching expense:", error);
        setError("Failed to load expense details");
      } finally {
        setLoading(false);
      }
    };
    fetchExpense();
  }, [campaignId, expenseId]);

  // Add this to see the debug info
  useEffect(() => {
    if (debugInfo) {
      console.log("🐛 Debug Info:", debugInfo);
    }
  }, [debugInfo]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading expense details...</p>
          <p className="text-sm text-gray-500 mt-2">
            Campaign: {campaignId} | Expense: {expenseId}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!expense) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-6">
            <h2 className="text-xl font-bold text-yellow-800 mb-2">Expense Not Found</h2>
            <p className="text-yellow-700 mb-4">
              Could not find expense with ID: {expenseId} for campaign: {campaignId}
            </p>
            
            {debugInfo && (
              <div className="bg-white rounded-lg p-4 text-sm">
                <h3 className="font-semibold mb-2">Debug Information:</h3>
                <pre className="whitespace-pre-wrap">
                  {JSON.stringify(debugInfo, null, 2)}
                </pre>
              </div>
            )}
            
            <div className="mt-4">
              <Link
                href={`/member/campaign/${campaignId}/expense`}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Back to Expenses List
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const totalAmount = expense.itemsList.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <Link
              href={`/member/campaign/${campaignId}/expense`}
              className="text-blue-600 hover:text-blue-700 font-medium mb-2 inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Expenses
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Expense Details</h1>
          </div>
        </div>

        {/* Expense Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">{expense.particular}</h2>
            <div className="flex flex-wrap gap-6 text-blue-100">
              <div>
                <span className="font-semibold">Expense ID:</span> {expense.id}
              </div>
              <div>
                <span className="font-semibold">Ledger ID:</span> {expense.ledgerId}
              </div>
              <div>
                <span className="font-semibold">Total Amount:</span> {totalAmount.toLocaleString()} Ks
              </div>
              <div>
                <span className="font-semibold">Items:</span> {expense.itemsList.length}
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Expense Items</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">#</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Item Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Quantity</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Unit Price</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Remarks</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {expense.itemsList.map((item, index) => (
                    <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-600">{index + 1}</td>
                      <td className="py-3 px-4 font-medium text-gray-900">{item.item}</td>
                      <td className="py-3 px-4 text-gray-600">{item.quantity}</td>
                      <td className="py-3 px-4 text-gray-600">{item.unitPrice.toLocaleString()} Ks</td>
                      <td className="py-3 px-4 text-gray-600">{item.remarks || "-"}</td>
                      <td className="py-3 px-4 font-semibold text-green-600">
                        {(item.quantity * item.unitPrice).toLocaleString()} Ks
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-gray-50">
                    <td colSpan={5} className="py-3 px-4 font-semibold text-gray-900 text-right">
                      Grand Total:
                    </td>
                    <td className="py-3 px-4 font-bold text-green-700 text-lg">
                      {totalAmount.toLocaleString()} Ks
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}