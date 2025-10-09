"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Search, PlusCircle, DollarSign, List, Clock, Filter, AlertTriangle, Loader } from 'lucide-react';

/**
 * @typedef {object} Campaign
 * @property {number} id
 * @property {string} title
 * @property {number} target
 * @property {number} raised
 * @property {'Active' | 'Completed' | 'Draft' | 'Suspended'} status
 * @property {string} startDate
 * @property {string} endDate
 * @property {number} progress
 * @property {string} category
 * @property {string} image
 */

// Helper function to format currency (MMK is used for the example)
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD', // Using USD as a standard placeholder, change to MMK if needed
        minimumFractionDigits: 0,
    }).format(amount);
};

// --- MOCK API CALL SIMULATION ---
// This function simulates fetching data from a backend endpoint.
const fetchCampaigns = async () => {
    console.log("Fetching campaigns from backend...");
    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock data structure returned by the API
    const apiResponse = [
        {
            id: 1,
            title: "Emergency Relief for Earthquake Victims",
            target: 5000000,
            raised: 3500000,
            status: 'Active',
            startDate: '2024-10-01',
            endDate: '2024-11-30',
            progress: 70,
            category: 'Disaster Relief',
            image: 'https://placehold.co/600x400/3e4c5b/ffffff?text=Disaster+Relief',
        },
        {
            id: 2,
            title: "Medical Supplies for Local Township Hospital",
            target: 2000000,
            raised: 2000000,
            status: 'Completed',
            startDate: '2024-07-15',
            endDate: '2024-08-30',
            progress: 100,
            category: 'Healthcare',
            image: 'https://placehold.co/600x400/5b3e5b/ffffff?text=Healthcare+Support',
        },
        {
            id: 3,
            title: "Building a School in a Rural Village",
            target: 10000000,
            raised: 1500000,
            status: 'Draft',
            startDate: '2024-11-01',
            endDate: '2025-01-31',
            progress: 15,
            category: 'Education',
            image: 'https://placehold.co/600x400/3e5b4c/ffffff?text=Education+Fund',
        },
    ];

    // In a real application, you would use:
    // const response = await fetch('/api/member/campaigns');
    // if (!response.ok) throw new Error('Failed to fetch campaigns');
    // return response.json();

    return apiResponse; // Return mock data for demonstration
};
// --- END MOCK API CALL SIMULATION ---

/**
 * Reusable Campaign Card Component for the Member's List
 * @param {{campaign: Campaign}} props
 */
const MemberCampaignCard = ({ campaign }) => {
    const { title, target, raised, status, progress, endDate, category, image } = campaign;

    const statusClasses = {
        'Active': 'bg-teal-500/20 text-teal-300 border-teal-500',
        'Completed': 'bg-green-500/20 text-green-300 border-green-500',
        'Draft': 'bg-amber-500/20 text-amber-300 border-amber-500',
        'Suspended': 'bg-red-500/20 text-red-300 border-red-500',
    };

    const StatusBadge = () => (
        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusClasses[status] || 'bg-gray-500/20 text-gray-400 border-gray-500'}`}>
            {status}
        </span>
    );

    return (
        <div className="bg-gray-800 rounded-xl shadow-xl overflow-hidden transform transition duration-300 hover:shadow-2xl hover:scale-[1.01]">
            <img 
                src={image} 
                alt={title} 
                className="w-full h-40 object-cover" 
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/3e4c5b/ffffff?text=CareNet"; }}
            />
            
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white leading-tight pr-4">{title}</h3>
                    <StatusBadge />
                </div>
                
                <div className="mb-4">
                    <p className="text-sm text-gray-400 mb-1 font-medium">Progress: {progress}%</p>
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                        <div 
                            className="h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 transition-all duration-500" 
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-gray-300 border-t border-gray-700 pt-4">
                    <div className="flex items-center gap-2">
                        <List size={18} className="text-teal-400" />
                        <span className="font-medium">Category:</span>
                        <span className="text-gray-300 truncate">{category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock size={18} className="text-amber-400" />
                        <span className="font-medium">Deadline:</span>
                        <span className="text-gray-300">{endDate}</span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2">
                        <DollarSign size={18} className="text-indigo-400" />
                        <span className="font-medium">Raised:</span>
                        <span className="text-white font-semibold">{formatCurrency(raised)}</span>
                        <span className="text-gray-400">/ {formatCurrency(target)}</span>
                    </div>
                </div>

                <div className="mt-6 flex justify-between gap-3">
                    <button className="flex-1 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-150 text-sm">
                        Manage
                    </button>
                    <button className="flex-1 py-2 bg-gray-700 text-gray-300 font-medium rounded-lg hover:bg-gray-600 transition duration-150 text-sm">
                        Details
                    </button>
                </div>
            </div>
        </div>
    );
};


// Main Component for Campaign List Page
const CampaignList = () => {
    const [campaigns, setCampaigns] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');

    // Load data when component mounts
    useEffect(() => {
        const loadCampaigns = async () => {
            try {
                const data = await fetchCampaigns();
                setCampaigns(data);
                setError(null);
            } catch (err) {
                console.error("Failed to load campaigns:", err);
                setError("Failed to load campaigns. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };

        loadCampaigns();
    }, []);

    // Filter logic applied to the data in memory
    const filteredCampaigns = campaigns.filter(campaign => {
        const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All' || campaign.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-900 min-h-full">
            <div className="flex justify-between items-center mb-6 border-b border-gray-700 pb-4">
                <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                    <List size={28} className="text-indigo-400" /> My Campaigns
                </h1>
                <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white font-semibold rounded-full hover:bg-teal-700 transition duration-150 shadow-md">
                    <PlusCircle size={20} /> Start New Campaign
                </button>
            </div>

            {/* Filter and Search Section */}
            <div className="bg-gray-800 p-4 rounded-xl shadow-inner mb-8">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search Input */}
                    <div className="relative flex-1">
                        <Search size={20} className="absolute left-3 top-3 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by campaign title..."
                            className="w-full p-3 pl-10 bg-gray-700 border border-gray-600 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-gray-200 placeholder-gray-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    {/* Status Filter */}
                    <div className="relative">
                        <Filter size={20} className="absolute left-3 top-3 text-gray-400 pointer-events-none" />
                        <select
                            className="w-full md:w-48 p-3 pl-10 bg-gray-700 border border-gray-600 rounded-lg text-gray-200 appearance-none focus:ring-indigo-500 focus:border-indigo-500"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Statuses</option>
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                            <option value="Draft">Draft</option>
                            <option value="Suspended">Suspended</option>
                        </select>
                        <span className="absolute right-3 top-3 text-gray-400 pointer-events-none">▼</span>
                    </div>
                </div>
            </div>

            {/* Content Area: Loading, Error, or Data */}
            {isLoading && (
                <div className="text-center p-20 bg-gray-800 rounded-xl flex flex-col items-center justify-center">
                    <Loader size={32} className="text-indigo-400 animate-spin mb-4" />
                    <p className="text-xl text-gray-300">Loading Campaigns...</p>
                </div>
            )}

            {error && !isLoading && (
                <div className="text-center p-12 bg-red-900/50 border border-red-500 rounded-xl flex flex-col items-center">
                    <AlertTriangle size={32} className="text-red-400 mb-4" />
                    <p className="text-xl text-red-300">{error}</p>
                </div>
            )}

            {!isLoading && !error && (
                <>
                    {/* Campaign Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {filteredCampaigns.length > 0 ? (
                            filteredCampaigns.map(campaign => (
                                <MemberCampaignCard key={campaign.id} campaign={campaign} />
                            ))
                        ) : (
                            <div className="md:col-span-2 xl:col-span-3 text-center p-12 bg-gray-800 rounded-xl">
                                <p className="text-xl text-gray-400">No campaigns found matching the search criteria.</p>
                            </div>
                        )}
                    </div>

                    {/* Summary */}
                    <div className="mt-10 pt-4 border-t border-gray-700 text-center text-gray-500">
                        <p>Total Campaigns: {campaigns.length} | Filter Results: {filteredCampaigns.length}</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default CampaignList;
