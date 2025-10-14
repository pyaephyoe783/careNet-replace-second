"use client";

import { getADistrictsByRegion, getAllRegions, getMyProfile, getTownshipsByDistrict, updateMyProfile } from "@/app/client/anonymous/client";
import { AddressResult } from "@/app/dto/common";
import React, { useCallback, useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

// -------------------------------------------------------------------------
// NOTE: External Import Error များကို ဖြေရှင်းရန် ယာယီ API Mock Functions
// -------------------------------------------------------------------------

// Type Definitions for Mocking
// interface AddressResult {
//     id: number;
//     name: string;
// }

// interface UserProfile {
//     name: string;
//     email: string;
//     phone: string;
//     address: string;
//     regionId: number;
//     districtId: number;
//     townshipId: number;
// }

// MOCK: Region, District, Township Data
// const MOCK_REGIONS: AddressResult[] = [
//     { id: 1, name: "Yangon Region" },
//     { id: 2, name: "Mandalay Region" },
// ];

// const MOCK_DISTRICTS: { [key: number]: AddressResult[] } = {
//     1: [{ id: 101, name: "Yangon North" }, { id: 102, name: "Yangon South" }],
//     2: [{ id: 201, name: "Aungmyaythazan" }, { id: 202, name: "Chanayethazan" }],
// };

// const MOCK_TOWNSHIPS: { [key: number]: AddressResult[] } = {
//     101: [{ id: 1001, name: "Bahan" }, { id: 1002, name: "Dagon" }],
//     102: [{ id: 1003, name: "Thaketa" }, { id: 1004, name: "Dala" }],
//     201: [{ id: 2001, name: "Aungmyaythazan Tsp" }],
//     202: [{ id: 2002, name: "Chanayethazan Tsp" }],
// };


// MOCK API Functions
// const getAllRegions = async (): Promise<AddressResult[]> => {
//     await new Promise(resolve => setTimeout(resolve, 300));
//     return MOCK_REGIONS;
// };

// const getADistrictsByRegion = async (regionId: number): Promise<AddressResult[]> => {
//     await new Promise(resolve => setTimeout(resolve, 300));
//     return MOCK_DISTRICTS[regionId] || [];
// };

// const getTownshipsByDistrict = async (districtId: number): Promise<AddressResult[]> => {
//     await new Promise(resolve => setTimeout(resolve, 300));
//     return MOCK_TOWNSHIPS[districtId] || [];
// };

// const getMyProfile = async (): Promise<UserProfile> => {
//     await new Promise(resolve => setTimeout(resolve, 500));
//     return {
//         name: 'Aung Aung',
//         email: 'aung@example.com',
//         phone: '09771234567',
//         address: 'No 15, Dagon St, Bahan Tsp',
//         regionId: 1, // Yangon
//         districtId: 101, // Yangon North
//         townshipId: 1001, // Bahan
//     };
// };

// MOCK: Update function based on user's provided signature
// const updateMyProfile = async (form: any, profileImage?: File | null) => {
//     await new Promise(resolve => setTimeout(resolve, 800));
//     console.log("MOCK API: 🚀 Updating profile form data:", form);
//     if (profileImage) {
//         console.log("MOCK API: 🖼️ Image file detected:", profileImage.name);
//     }
//     // Simulate a successful response
//     return { status: 200, message: "User profile updated successfully (MOCK)" };
// };
// -------------------------------------------------------------------------
// -------------------------------------------------------------------------


// Form Data Interface (Matches required inputs)
export type EditUserFormInputs = {
    name: string;
    email: string;
    phone: string;
    address: string;
    password: string; // Optional password
    profileImage: FileList; // FileList type for file input
    // The IDs will be handled by separate state/select changes, not react-hook-form inputs
};

export default function EditUserForm() {
    // UI State for Address Dropdowns
    const [regions, setRegions] = useState<AddressResult[]>([]);
    const [districts, setDistricts] = useState<AddressResult[]>([]);
    const [townships, setTownships] = useState<AddressResult[]>([]);

    // State to hold selected IDs
    const [selectedRegionId, setSelectedRegionId] = useState<number | null>(null);
    const [selectedDistrictId, setSelectedDistrictId] = useState<number | null>(null);
    const [selectedTownshipId, setSelectedTownshipId] = useState<number | null>(null);

    // General UI State
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
    
    // React Hook Form
    const { register, handleSubmit, reset } = useForm<EditUserFormInputs>();

    // --- Data Fetching Logic (Cascading Dropdowns) ---

    // 1. Fetch Regions on load
    useEffect(() => {
        const fetchRegions = async () => {
            try {
                const result = await getAllRegions();
                setRegions(result ?? []);
            } catch (e) {
                console.error(e);
                setMessage({ text: "Failed to load regions.", type: 'error' });
            }
        };
        fetchRegions();
    }, []);

    // 2. Fetch Districts when Region changes
    useEffect(() => {
        setDistricts([]);
        setSelectedDistrictId(null);
        setTownships([]);
        setSelectedTownshipId(null);
        
        if (selectedRegionId === null) return;
        
        const fetchDistricts = async (id: number) => {
            try {
                const result = await getADistrictsByRegion(id);
                setDistricts(result ?? []);
                // If there's only one, auto-select it
                if (result?.length === 1) setSelectedDistrictId(result[0].id);
            } catch (e) {
                console.error(e);
                setMessage({ text: "Failed to load districts.", type: 'error' });
            }
        };
        fetchDistricts(selectedRegionId);
    }, [selectedRegionId]);

    // 3. Fetch Townships when District changes
    useEffect(() => {
        setTownships([]);
        setSelectedTownshipId(null);
        
        if (selectedDistrictId === null) return;
        
        const fetchTownships = async (id: number) => {
            try {
                const result = await getTownshipsByDistrict(id);
                setTownships(result ?? []);
                // If there's only one, auto-select it
                if (result?.length === 1) setSelectedTownshipId(result[0].id);
            } catch (e) {
                console.error(e);
                setMessage({ text: "Failed to load townships.", type: 'error' });
            }
        };
        fetchTownships(selectedDistrictId);
    }, [selectedDistrictId]);


    // 4. Load User Profile and Set Initial Values
    const loadProfileData = useCallback(async () => {
        setMessage(null);
        setLoading(true);
        try {
            const profile = await getMyProfile();
            console.log("👤 Profile loaded:", profile);

            // Set address IDs first to trigger cascade loading
            setSelectedRegionId(profile.regionId || null);
            setSelectedDistrictId(profile.districtId || null);
            setSelectedTownshipId(profile.townshipId || null);

            // Pre-fill form inputs
            reset({
                name: profile.name || "",
                email: profile.email || "",
                phone: profile.phone || "",
                address: profile.address || "",
                password: "" // Always clear password field
            });

        } catch (err) {
            console.error("❌ Failed to load profile:", err);
            setMessage({ text: "Failed to load user profile data.", type: 'error' });
        } finally {
            setLoading(false);
        }
    }, [reset]);

    useEffect(() => {
        if(regions.length > 0) {
            // Only load profile after regions are available to ensure proper pre-selection
            loadProfileData();
        }
    }, [regions, loadProfileData]);


    // --- Form Submission Logic ---
    const onSubmit: SubmitHandler<EditUserFormInputs> = async (data) => {
        setMessage(null);
        setSubmitting(true);

        if (!selectedTownshipId) {
            setMessage({ text: "Please select a complete Region, District, and Township.", type: 'error' });
            setSubmitting(false);
            return;
        }

        try {
            // 1. Construct the JSON form object
            const formPayload = {
                name: data.name,
                email: data.email,
                phone: data.phone,
                address: data.address,
                // Pass IDs from state for submission
                region: selectedRegionId, 
                district: selectedDistrictId, 
                township: selectedTownshipId,
                // Only include password if provided
                ...(data.password && data.password.trim() !== "" ? { password: data.password } : {}),
            };
            
            // 2. Extract profile image file
            const profileImageFile = data.profileImage?.[0] || null;

            // 3. Call the updateMyProfile API (with mock/real API depending on environment)
            const result = await updateMyProfile(formPayload as any, profileImageFile);

            // if (result.status === 200) {
            //     setMessage({ text: "✅ User profile updated successfully!", type: 'success' });
            // } else {
            //     setMessage({ text: result.message || "Update failed due to server error.", type: 'error' });
            // }

        } catch (error: any) {
            console.error("❌ Update failed:", error);
            const msg = error.response?.data?.message || error.message || "An unknown error occurred during update.";
            setMessage({ text: `❌ Update failed: ${msg}`, type: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return (
        <div className="max-w-xl mx-auto mt-12 p-8 bg-white rounded-xl shadow-lg border border-gray-100 flex justify-center items-center h-48">
            <svg className="animate-spin h-6 w-6 text-blue-500 mr-3" viewBox="0 0 24 24">...</svg>
            <span className="text-gray-600 font-semibold">Loading Profile and Address Data...</span>
        </div>
    );

    return (
        <div className="max-w-xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-2xl border border-gray-100 font-inter">
            <h2 className="text-3xl font-extrabold text-center mb-8 text-gray-900">
                Edit User Profile
            </h2>

            {/* Custom Message Box (Replacing alert) */}
            {message && (
                <div className={`mb-5 p-4 rounded-xl text-sm font-medium transition duration-300 border ${message.type === 'success' ? 'bg-green-100 text-green-800 border-green-300' : 'bg-red-100 text-red-800 border-red-300'}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Basic Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-700">Name <span className="text-red-500">*</span></label>
                        <input type="text" {...register("name", { required: "Name is required" })} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-700">Email <span className="text-red-500">*</span></label>
                        <input type="email" {...register("email", { required: "Email is required" })} className="w-full p-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed text-gray-600 shadow-sm" disabled />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-700">Phone</label>
                        <input type="tel" {...register("phone")} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-700">Address</label>
                        <input type="text" {...register("address")} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" />
                    </div>
                </div>

                {/* Address Dropdowns */}
                <div className="space-y-4 pt-2">
                    <h3 className="text-lg font-bold text-gray-800 border-b pb-1">Address Selection</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Region */}
                        <select 
                            value={selectedRegionId ?? ""}
                            onChange={(e) => setSelectedRegionId(Number(e.target.value) || null)}
                            required
                            className="w-full p-3 border border-gray-300 bg-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm appearance-none cursor-pointer"
                        >
                            <option value="" disabled>Select Region</option>
                            {regions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                        </select>

                        {/* District */}
                        <select 
                            value={selectedDistrictId ?? ""}
                            onChange={(e) => setSelectedDistrictId(Number(e.target.value) || null)}
                            required
                            disabled={!selectedRegionId || districts.length === 0}
                            className="w-full p-3 border border-gray-300 bg-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm appearance-none cursor-pointer disabled:bg-gray-100 disabled:text-gray-500"
                        >
                            <option value="" disabled>Select District</option>
                            {districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                        </select>

                        {/* Township */}
                        <select 
                            value={selectedTownshipId ?? ""}
                            onChange={(e) => setSelectedTownshipId(Number(e.target.value) || null)}
                            required
                            disabled={!selectedDistrictId || townships.length === 0}
                            className="w-full p-3 border border-gray-300 bg-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm appearance-none cursor-pointer disabled:bg-gray-100 disabled:text-gray-500"
                        >
                            <option value="" disabled>Select Township</option>
                            {townships.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                        </select>
                    </div>
                    {selectedDistrictId && townships.length === 0 && (
                        <p className="text-xs text-red-500 mt-1">No townships found for this district.</p>
                    )}
                </div>
                
                {/* Password & Image */}
                <div className="space-y-4 pt-2 border-t border-gray-200">
                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-700">New Password</label>
                        <input
                            type="password"
                            {...register("password")} 
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                            placeholder="Leave blank to keep current password"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Password အသစ်ပြောင်းရန်သာ ဖြည့်ပါ။
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-1 text-gray-700">Profile Image (Optional)</label>
                        <input
                            type="file"
                            {...register("profileImage")}
                            className="w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 shadow-sm"
                            accept="image/*"
                        />
                    </div>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={submitting || !selectedTownshipId}
                    className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-200 font-bold shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2 transform hover:scale-[1.005] active:scale-[0.99]"
                >
                    {submitting ? (
                        <>
                            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Updating Profile...</span>
                        </>
                    ) : (
                        <span>Save Changes</span>
                    )}
                </button>
            </form>
        </div>
    );
}
