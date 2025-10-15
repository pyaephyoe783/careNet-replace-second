"use client";

import React, { useState, useEffect } from "react";
import { FiUsers, FiMessageSquare, FiDollarSign, FiCheckCircle } from "react-icons/fi";

export default function BranchAdminDashboard() {
  // Dummy state for UI
  const [stats, setStats] = useState({
    totalCampaigns: 12,
    pendingApprovals: 3,
    messages: 7,
    reports: 5,
  });

  const [recentCampaigns, setRecentCampaigns] = useState([
    {
      id: 1,
      title: "Food Relief Campaign",
      status: "PUBLISHED",
      goalAmount: 5000,
      currentAmount: 3200,
      eventType: "URGENT",
    },
    {
      id: 2,
      title: "School Supplies Drive",
      status: "DRAFT",
      goalAmount: 2000,
      currentAmount: 0,
      eventType: "NORMAL",
    },
  ]);

  const statusColor = (status: string) => {
    switch (status) {
      case "DRAFT":
        return "bg-gray-100 text-gray-700";
      case "PUBLISHED":
        return "bg-blue-100 text-blue-700";
      case "CLOSED":
        return "bg-red-100 text-red-700";
      case "CANCELLED":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
          <FiUsers className="text-3xl text-blue-500" />
          <div>
            <p className="text-gray-500 text-sm">Total Campaigns</p>
            <p className="text-2xl font-bold">{stats.totalCampaigns}</p>
          </div>
        </div>
        <div className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
          <FiCheckCircle className="text-3xl text-green-500" />
          <div>
            <p className="text-gray-500 text-sm">Pending Approvals</p>
            <p className="text-2xl font-bold">{stats.pendingApprovals}</p>
          </div>
        </div>
        <div className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
          <FiMessageSquare className="text-3xl text-purple-500" />
          <div>
            <p className="text-gray-500 text-sm">Messages</p>
            <p className="text-2xl font-bold">{stats.messages}</p>
          </div>
        </div>
        <div className="bg-white shadow rounded-xl p-4 flex items-center gap-4">
          <FiDollarSign className="text-3xl text-yellow-500" />
          <div>
            <p className="text-gray-500 text-sm">Reports</p>
            <p className="text-2xl font-bold">{stats.reports}</p>
          </div>
        </div>
      </div>

      {/* Recent Campaigns Table */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">Recent Campaigns</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-2 px-4 text-gray-500">Title</th>
                <th className="py-2 px-4 text-gray-500">Status</th>
                <th className="py-2 px-4 text-gray-500">Goal</th>
                <th className="py-2 px-4 text-gray-500">Current</th>
                <th className="py-2 px-4 text-gray-500">Event Type</th>
                <th className="py-2 px-4 text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentCampaigns.map((c) => (
                <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-2 px-4">{c.title}</td>
                  <td className="py-2 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${statusColor(c.status)}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-2 px-4">${c.goalAmount.toLocaleString()}</td>
                  <td className="py-2 px-4">${c.currentAmount.toLocaleString()}</td>
                  <td className="py-2 px-4">{c.eventType}</td>
                  <td className="py-2 px-4">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded-lg shadow hover:bg-blue-700 transition text-sm">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Messages */}
      <div className="bg-white shadow rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">Recent Messages</h2>
        <ul className="space-y-2">
          <li className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
            <span>User John sent a new message</span>
            <span className="text-gray-400 text-sm">2 hours ago</span>
          </li>
          <li className="p-3 bg-gray-50 rounded-lg flex justify-between items-center">
            <span>User Jane sent a new message</span>
            <span className="text-gray-400 text-sm">5 hours ago</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
