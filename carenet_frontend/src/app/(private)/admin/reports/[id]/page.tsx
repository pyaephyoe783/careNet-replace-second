'use client'

import { createBranchAdmin, getRegionByUserEmail, getReportByRequestedEmail, MarkAsRead, sendMessage } from "@/app/client/admin/admin";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export interface AdminReportDto {
  id: number;
  title: string;
  content: string;
  requestedUserId: string;
}

const Icon = {
  Loader: ({ className = "w-6 h-6", color = "currentColor" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={2} stroke={color} className={`${className} animate-spin`}>
      <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M4 12a8 8 0 018-8v4m0 0l3-3m-3 3l-3-3" />
    </svg>
  ),
  Alert: ({ color = "currentColor", className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
      viewBox="0 0 24 24" strokeWidth={2} stroke={color} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M10.29 3.86L1.86 18.14A2 2 0 003.5 22h17a2 2 0 001.64-3.86L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12" y2="17" />
    </svg>
  ),
  Check: ({ className = "w-5 h-5", color = "white" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
      viewBox="0 0 24 24" strokeWidth={2} stroke={color} className={className}>
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M22 11.08V12a10 10 0 11-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  X: ({ className = "w-5 h-5", color = "white" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none"
      viewBox="0 0 24 24" strokeWidth={2} stroke={color} className={className}>
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  )
};

export default function AdminReportDetails() {

  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [messageContent, setMessageContent] = useState("");
  const [showMessageBox, setShowMessageBox] = useState(false);
  const [region, setRegion] = useState<number | null>(null); // fix

  const params = useParams();
  const email = params?.id as string;

  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState<AdminReportDto[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!email) return;

    const fetchReportsAndRegion = async () => {
      setLoading(true);
      setError("");
      try {
        const [reportData, regionData] = await Promise.all([
          getReportByRequestedEmail(email),
          getRegionByUserEmail(email),
        ]);
        setReports(Array.isArray(reportData) ? reportData : []);
        setRegion(regionData);
      } catch (err) {
        console.error(err);
        setError("Failed to load report details. Please check the email and network connection.");
        setReports([]);
        setRegion(null);
      } finally {
        setLoading(false);
      }
    };

    fetchReportsAndRegion();
  }, [email]);

  const handleApprove = async (userId: string, regionId: number | null) => {
    if (!regionId) return alert("Region not found!");
    try {
      await createBranchAdmin(regionId, userId);
      setSelectedUser(userId);
      setMessageContent("Congratulations! You have been approved as Branch Admin.");
      setShowMessageBox(true);
    } catch (err) {
      console.error(err);
      alert("Failed to approve user.");
    }
  };

  const handleReject = (userId: string) => {
    setSelectedUser(userId);
    setMessageContent("Sorry! Your request was rejected.");
    setShowMessageBox(true);
  };

  // --- Render ---
  return (
    <>
      {/* Message Box */}
      {showMessageBox && selectedUser && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-6 w-96 shadow-lg space-y-4">
            <h3 className="text-lg font-bold text-gray-700">
              Send Message to {selectedUser}
            </h3>
            <textarea
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              className="w-full p-2 border rounded-lg resize-none"
              rows={4}
            />
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded-lg"
                onClick={() => setShowMessageBox(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                onClick={async () => {
                  await sendMessage(selectedUser, messageContent);
                  setShowMessageBox(false);
                }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="space-y-8 max-w-5xl mx-auto p-4 sm:p-6">
        <h1 className="text-3xl font-extrabold text-gray-900 border-b pb-3">
          Reports for: <span className="text-indigo-600">{email}</span>
        </h1>

        {loading ? (
          <div className="flex flex-col justify-center items-center h-96 bg-white rounded-xl shadow-lg">
            <Icon.Loader className="w-8 h-8 text-indigo-500" />
            <p className="mt-3 text-lg font-medium text-gray-700">
              Loading Reports...
            </p>
          </div>
        ) : error ? (
          <div className="p-8 bg-red-50 border border-red-200 rounded-xl shadow-lg flex items-center">
            <Icon.Alert className="w-6 h-6 text-red-500 mr-3" />
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        ) : !reports.length ? (
          <div className="p-8 bg-yellow-50 border border-yellow-200 rounded-xl shadow-lg flex items-center">
            <Icon.Alert className="w-6 h-6 text-yellow-500 mr-3" />
            <p className="text-yellow-800 font-medium">
              No reports found for <strong>{email}</strong>.
            </p>
          </div>
        ) : (
          reports.map((report) => (
            <div
              key={report.id}
              className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transition-transform hover:scale-[1.01]"
            >
              <div className="px-6 py-4 border-b flex justify-between items-center">
                <h2 className="text-xl font-semibold text-indigo-600">{report.title}</h2>
                <span className="text-sm font-medium text-gray-500">ID: #{report.id}</span>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-500">Requested User ID</p>
                  <Link
                    href={`/admin/member/details/${report.requestedUserId}`}
                    className="text-base font-bold text-gray-800 hover:text-indigo-600 transition-colors"
                  >
                    {report.requestedUserId}
                  </Link>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-500">Content</p>
                  <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg max-h-64 overflow-y-auto">
                    <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                      {report.content}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-3">
                  <button
                    onClick={() => handleReject(report.requestedUserId)}
                    className="w-full sm:w-auto px-6 py-3 bg-red-600 text-white font-semibold rounded-xl shadow-md hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Icon.X /> Reject
                  </button>
                  <button
                    onClick={() => handleApprove(report.requestedUserId, region)}
                    className="w-full sm:w-auto px-6 py-3 bg-green-600 text-white font-semibold rounded-xl shadow-md hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Icon.Check /> Approve
                  </button>
                </div>
              </div>
            </div>
          ))
        )}

        <div className="pt-4 text-center sm:text-left">
          <Link
            href="/admin"
            className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
          >
            &larr; Back to Dashboard
          </Link>
        </div>
      </div>
    </>
  );
}
