'use client'

import { getUnreadNotification, MarkAsRead } from "@/app/client/admin/admin";
import { NotificationResult } from "@/app/dto/common";
import { authStore } from "@/app/store/auth-result.store";
import Sidebar from "@/components/SideBar/sidebar";
import Link from "next/link";
import { ReactNode, useCallback, useEffect, useState } from "react";
import {
    FiBell,
    FiAlertCircle,
    FiMessageSquare,
    FiDollarSign,
    FiUserPlus,
    FiFileText,
    FiRefreshCw,
    FiX,
    FiCheckCircle,
    FiChevronDown,
    FiLogOut,
    FiSettings,
} from "react-icons/fi";
import { BarChart3, Heart, CreditCard, BookOpen, PlusCircle } from "lucide-react";
import { usePathname } from "next/navigation";

const MAX_NOTIFICATIONS_DISPLAY = 5;

// 🎨 Better Notification visuals
const getNotificationVisuals = (type: NotificationResult["type"]) => {
    switch (type) {
        case "CAMPAIGN_REQUEST":
            return { icon: <FiUserPlus className="w-5 h-5 text-indigo-500" />, title: "New Campaign Request", color: "text-indigo-600", bgColor: "bg-indigo-100/60" };
        case "CAMPAIGN_REPORT":
            return { icon: <FiFileText className="w-5 h-5 text-orange-500" />, title: "Campaign Completed", color: "text-orange-600", bgColor: "bg-orange-100/60" };
        case "ADMIN_REPORT":
            return { icon: <FiAlertCircle className="w-5 h-5 text-red-600" />, title: "Branch Admin Request", color: "text-red-600", bgColor: "bg-red-100/60" };
        case "SYSTEM_ALERT":
            return { icon: <FiAlertCircle className="w-5 h-5 text-yellow-600" />, title: "System Alert", color: "text-yellow-700", bgColor: "bg-yellow-100/60" };
        case "PAYMENT_RECEIVED":
            return { icon: <FiDollarSign className="w-5 h-5 text-green-600" />, title: "Payment Received", color: "text-green-600", bgColor: "bg-green-100/60" };
        case "MESSAGE":
            return { icon: <FiMessageSquare className="w-5 h-5 text-blue-500" />, title: "New Message", color: "text-blue-600", bgColor: "bg-blue-100/60" };
        default:
            return { icon: <FiBell className="w-5 h-5 text-gray-500" />, title: "General Notification", color: "text-gray-600", bgColor: "bg-gray-100/60" };
    }
};

// 🪟 Notification Detail Modal (beautiful, smooth, glass-like)
const NotificationDetailModal = ({ notification, onClose }: { notification: NotificationResult; onClose: () => void }) => {
    const visuals = getNotificationVisuals(notification.type);
    const hasCampaignId = notification.requestedCampaignId !== null && notification.requestedCampaignId !== undefined;

    const handleMarkAsReadAndNavigate = async (callback: () => void) => {
        try {
            await MarkAsRead(notification.id);
        } catch (err) {
            console.error("Failed to mark as read:", err);
        } finally {
            onClose();
            callback();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[1000] p-4 animate-fadeIn" onClick={onClose}>
            <div
                className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-lg transform transition-all overflow-hidden ring-1 ring-gray-200 hover:ring-indigo-200 hover:shadow-indigo-200/50"
                onClick={(e) => e.stopPropagation()}
            >
                <div className={`p-6 flex items-start justify-between border-b ${visuals.bgColor}`}>
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${visuals.bgColor}`}>{visuals.icon}</div>
                        <h3 className={`text-xl font-semibold ${visuals.color}`}>{visuals.title}</h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition-all hover:text-gray-700"
                    >
                        <FiX className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-5 text-gray-700">
                    <div className="bg-gray-50/80 p-4 rounded-xl border border-gray-200 shadow-inner">
                        <p className="text-sm font-semibold mb-2">Message:</p>
                        <p className="text-gray-800 leading-relaxed">{notification.payload}</p>
                    </div>

                    {notification.type === "PAYMENT_RECEIVED" && (
                        <p className="text-sm text-green-600 font-medium flex items-center gap-2 pt-2">
                            <FiCheckCircle className="w-4 h-4" /> Transaction ID: {notification.id}
                        </p>
                    )}

                    {hasCampaignId && (
                        <div className="p-5 border-t flex justify-end gap-3">
                            <p className="text-sm text-indigo-600 font-medium">
                            Related Campaign ID: <span className="font-mono">#{notification.requestedCampaignId}</span>
                        </p>

                        <Link
                            href={`/branchadmin/campaigns/${notification.requestedCampaignId}`}
                            onClick={(e) => {
                                e.preventDefault();
                                handleMarkAsReadAndNavigate(() => {
                                    window.location.href = `/branchadmin/campaigns/${notification.requestedCampaignId}`;
                                })
                            }}
                            className="px-4 py-2 text-sm font-medium rounded-lg text-indigo-600 border border-indigo-600 hover:bg-indigo-50 transition-colors flex items-center"
                        >
                            Go to Campaign
                        </Link>
                        </div>
                        
                    )}
                </div>
{/* 
                <div className="p-5 border-t flex justify-end gap-3">
                    {/* <button 
                        onClick={() => handleMarkAsRead(notification.id)} 
                        className="px-4 py-2 text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 transition-colors"
                    >
                        Mark as Read
                    </button> */}
                    {/* Primary action based on type */}
                    {/* {hasCampaignId && ( */}
                        
                    {/* // )} */}
                    {/* {notification.type === 'ADMIN_REPORT' && (
                        <Link
                            href={`/admin/reports/${notification.sender}`}
                            onClick={(e) => {
                                e.preventDefault();
                                handleMarkAsReadAndNavigate(() => {
                                    window.location.href = `/admin/reports/${notification.sender}`;
                                })
                            }}
                            className="px-4 py-2 text-sm font-medium rounded-lg text-indigo-600 border border-indigo-600 hover:bg-indigo-50 transition-colors flex items-center"
                        >
                            Review Request
                        </Link>
                    )} */}
                {/* </div> */}
            </div>
        </div>
    );
};

// 🔔 Notification Dropdown (glass card)
const NotificationDropdown = ({ notifications, onClose, onNotificationClick }: {
    notifications: NotificationResult[];
    onClose: () => void;
    onNotificationClick: (notification: NotificationResult) => void;
}) => {
    const displayedNotifications = notifications.slice(0, MAX_NOTIFICATIONS_DISPLAY);
    const hiddenCount = notifications.length - displayedNotifications.length;

    return (
        <div
            className="absolute right-0 mt-3 w-80 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl ring-1 ring-gray-200 z-50 animate-fadeIn overflow-hidden"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="p-4 border-b border-gray-100 bg-gray-50/80">
                <h3 className="text-base font-bold text-gray-900">Notifications ({notifications.length})</h3>
            </div>

            {notifications.length === 0 ? (
                <p className="p-5 text-gray-500 text-sm text-center">You're all caught up 🎉</p>
            ) : (
                <ul className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                    {displayedNotifications.map((n) => {
                        const visuals = getNotificationVisuals(n.type);
                        const subText = n.sender ? (
                            <>
                                From: <span className="text-blue-600 font-semibold">{n.sender}</span>
                            </>
                        ) : (
                            n.payload.substring(0, 30) + "..."
                        );

                        return (
                            <li
                                key={n.id}
                                className="p-4 hover:bg-indigo-50/60 transition-all cursor-pointer flex gap-3 items-start hover:translate-x-1"
                                onClick={() => {
                                    onNotificationClick(n);
                                    onClose();
                                }}
                            >
                                <div className={`p-2 rounded-full ${visuals.bgColor}`}>{visuals.icon}</div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-gray-800">{visuals.title}</p>
                                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">{subText}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}

            {hiddenCount > 0 && (
                <div className="p-4 text-center border-t border-gray-100 bg-gray-50/80">
                    <Link href="#" onClick={onClose} className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                        View all {notifications.length} notifications
                    </Link>
                </div>
            )}
        </div>
    );
};

// 👤 Profile Dropdown (refined)
const ProfileDropdown = ({ email, onClose, onLogout }: { email: string; onClose: () => void; onLogout: () => void }) => (
    <div
        className="absolute right-0 mt-3 w-64 bg-white/90 backdrop-blur-lg rounded-2xl shadow-2xl ring-1 ring-gray-200 z-50 animate-fadeIn overflow-hidden"
        onClick={(e) => e.stopPropagation()}
    >
        <div className="p-4 border-b border-gray-100 bg-gray-50/70">
            <p className="text-xs text-gray-500">Signed in as</p>
            <p className="text-sm text-indigo-700 font-semibold truncate">{email}</p>
        </div>
        <ul className="py-1">
            <li>
                <Link
                    href={`admin/member/details/${email}`}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                    <FiSettings size={16} className="text-indigo-400" />
                    Profile Settings
                </Link>
            </li>
            <li>
                <button
                    onClick={onLogout}
                    className="flex items-center gap-3 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                    <FiLogOut size={16} className="text-red-400" />
                    Log Out
                </button>
            </li>
        </ul>
    </div>
);

const userLinks = [
    { href: "/member", label: "Dashboard", icon: BarChart3 },
    { href: "/categories", label: "Categories", icon: Heart },
    { href: "/member/myDonations", label: "Donations", icon: CreditCard },
    { href: "/member/campaign/CampaignList", label: "My Campaigns", icon: BookOpen },
];

const useActiveLink = () => {
    const pathname = usePathname();
    return (href: string) => pathname.startsWith(href);
};

// 🌈 Main AdminLayout — soft glassy dashboard feel
export default function AdminLayout({ children }: { children: ReactNode }) {
    const [notifications, setNotifications] = useState<NotificationResult[]>([]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [isFetching, setIsFetching] = useState(false);
    const [selectedNotification, setSelectedNotification] = useState<NotificationResult | null>(null);
    const [showProfile, setShowProfile] = useState(false);

    const auth = authStore((state) => state.auth);
    const email = auth?.email || "Admin User";
    const initial = email.charAt(0).toUpperCase();
    const clearAuth = authStore((state) => state.clearAuth);
    const isActiveLink = useActiveLink();

    const handleLogout = () => {
        clearAuth();
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = "/";
    };

    const fetchNotifications = useCallback(async () => {
        if (!email) return;
        setIsFetching(true);
        try {
            const result = await getUnreadNotification(email);
            setNotifications(result);
        } catch (err) {
            console.error("Fetch Error:", err);
        } finally {
            setIsFetching(false);
        }
    }, [email]);

    useEffect(() => {
        fetchNotifications();
    }, [fetchNotifications]);

    const handleNotificationClick = (notification: NotificationResult) => setSelectedNotification(notification);
    const handleCloseModal = () => {
        setSelectedNotification(null);
        fetchNotifications();
    };

    return (
        <div className="flex bg-gradient-to-br from-gray-50 via-white to-indigo-50 min-h-screen">
            <Sidebar />
            <main className="flex-1 flex flex-col">
                <header className="bg-white/80 backdrop-blur-lg shadow-md border-b border-gray-100 sticky top-0 z-40 h-20 px-10 flex items-center justify-between">
                    <div className="flex items-center gap-8 h-full">
                        <Link href="/member" className="flex items-center gap-2">
                            <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 to-purple-600 tracking-tight">
                                Admin Portal
                            </span>
                        </Link>

                        <nav className="flex items-center h-full">
                            {userLinks.map((link) => {
                                const Icon = link.icon;
                                const active = isActiveLink(link.href);
                                return (
                                    <Link
                                        href={link.href}
                                        key={link.href}
                                        className={`relative flex items-center h-full px-4 py-2 font-medium transition-all group ${active
                                                ? "text-indigo-700"
                                                : "text-gray-600 hover:text-indigo-600"
                                            }`}
                                    >
                                        <Icon size={18} className={`${active ? "text-indigo-500" : "text-gray-400 group-hover:text-indigo-500"} mr-2`} />
                                        <span className="text-sm font-semibold">{link.label}</span>
                                        {active && <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-t-lg"></div>}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href={"/member/campaign/create"}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2 rounded-full font-semibold shadow-md hover:shadow-lg transition-transform hover:scale-[1.02] text-sm flex items-center gap-2"
                        >
                            <PlusCircle size={16} /> Create Campaign
                        </Link>

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                id="notification-button"
                                className={`relative p-2.5 rounded-full transition-all ${showNotifications ? "bg-indigo-100 text-indigo-700" : "hover:bg-gray-100 text-gray-600 hover:text-indigo-600"
                                    }`}
                                onClick={() => {
                                    setShowNotifications(!showNotifications);
                                    setShowProfile(false);
                                }}
                                disabled={isFetching}
                            >
                                {isFetching ? (
                                    <FiRefreshCw className="w-6 h-6 animate-spin text-indigo-500" />
                                ) : (
                                    <FiBell className="w-6 h-6" />
                                )}

                                {notifications.length > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ring-2 ring-white shadow-md">
                                        {notifications.length > 9 ? "9+" : notifications.length}
                                    </span>
                                )}
                            </button>

                            {showNotifications && (
                                <NotificationDropdown
                                    notifications={notifications}
                                    onClose={() => setShowNotifications(false)}
                                    onNotificationClick={handleNotificationClick}
                                />
                            )}
                        </div>

                        {/* Profile */}
                        <div className="relative">
                            <button
                                id="profile-button"
                                onClick={() => {
                                    setShowProfile(!showProfile);
                                    setShowNotifications(false);
                                }}
                                className="flex items-center gap-2 p-1.5 rounded-full transition-all focus:ring-2 focus:ring-indigo-500"
                            >
                                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-base shadow-md">
                                    {initial}
                                </div>
                                <FiChevronDown className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${showProfile ? "rotate-180" : ""}`} />
                            </button>

                            {showProfile && (
                                <ProfileDropdown email={email} onClose={() => setShowProfile(false)} onLogout={handleLogout} />
                            )}
                        </div>
                    </div>
                </header>

                <div className="p-10">{children}</div>
            </main>

            {selectedNotification && (
                <NotificationDetailModal notification={selectedNotification} onClose={handleCloseModal} />
            )}
        </div>
    );
}
