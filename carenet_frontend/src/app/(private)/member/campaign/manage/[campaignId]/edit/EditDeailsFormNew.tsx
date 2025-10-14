"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import {
  getAllRegions,
  getADistrictsByRegion,
  getTownshipsByDistrict,
} from "@/app/client/anonymous/client";
import { securedClient } from "@/app/client/instance";
import { AddressResult, CategoryResult, CampaignResult } from "@/app/dto/common";
import { getAllCategories } from "@/app/client/admin/admin";

interface UpdateCampaignForm {
  title: string;
  shortDescription: string;
  content: string;
  goalAmount: number;
  durationInDays: number;
  isOrganization: boolean;
  organizationName?: string;
  address: string;
  phone: string;
  email: string;
  eventType: string;
  categoryIds: number[];
  requestMessage: string;
  photos?: FileList;
  townshipId?: number;
}

interface Props {
  campaign: CampaignResult;
}

export default function CampaignEditFormNew({ campaign }: Props) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { isSubmitting, errors },
  } = useForm<UpdateCampaignForm>();

  const [categories, setCategories] = useState<CategoryResult[]>([]);
  const [regions, setRegions] = useState<AddressResult[]>([]);
  const [districts, setDistricts] = useState<AddressResult[]>([]);
  const [townships, setTownships] = useState<AddressResult[]>([]);

  const [selectedRegion, setSelectedRegion] = useState<number | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);
  const [selectedTownship, setSelectedTownship] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);

  const isOrganization = watch("isOrganization");

  // --- Fetch categories ---
  const fetchCategories = useCallback(async () => {
    try {
      const result = await getAllCategories();
      setCategories(result || []);
    } catch (e) {
      console.error(e);
      setError("Failed to load categories.");
    }
  }, []);

  // --- Fetch regions ---
  const fetchRegions = useCallback(async () => {
    try {
      const result = await getAllRegions();
      setRegions(result || []);
    } catch (e) {
      console.error(e);
      setError("Failed to load regions.");
    }
  }, []);

  // --- Initialize form data only once ---
  useEffect(() => {
    if (hasInitialized) return;

    reset({
      title: campaign.title,
      shortDescription: campaign.shortDescription,
      content: campaign.content,
      goalAmount: campaign.goalAmount,
      durationInDays: campaign.durationInDays,
      isOrganization: campaign.isOrganization,
      organizationName: campaign.organizationName || "",
      address: campaign.address,
      phone: campaign.phone,
      email: campaign.email,
      eventType: campaign.eventType,
      categoryIds: campaign.categoryIdList || [],
  
      townshipId: campaign.township || undefined,
    });

    setSelectedTownship(campaign.township || null);
    setHasInitialized(true);
    
    // Load initial data
    fetchCategories();
    fetchRegions();
    
    console.log("Form initialized with township:", campaign.township);
  }, [campaign, reset, hasInitialized, fetchCategories, fetchRegions]);

  // --- Simple address setup ---
  useEffect(() => {
    if (!hasInitialized || !campaign.township || regions.length === 0) return;

    setSelectedTownship(campaign.township);
    setError("Please select your region and district to verify the township.");
    setIsLoadingAddress(false);
    
  }, [campaign.township, regions, hasInitialized]);

  // --- Load districts when region changes ---
  useEffect(() => {
    if (!selectedRegion) {
      setDistricts([]);
      setSelectedDistrict(null);
      setTownships([]);
      setSelectedTownship(null);
      return;
    }

    const fetchDistricts = async () => {
      try {
        setIsLoadingAddress(true);
        const res = await getADistrictsByRegion(selectedRegion);
        setDistricts(res || []);
        setSelectedDistrict(null);
        setTownships([]);
        setSelectedTownship(null);
        setError(null);
      } catch (e: any) {
        console.error(e);
        setDistricts([]);
        setError("Failed to load districts.");
      } finally {
        setIsLoadingAddress(false);
      }
    };

    fetchDistricts();
  }, [selectedRegion]);

  // --- Load townships when district changes ---
  useEffect(() => {
    if (!selectedDistrict) {
      setTownships([]);
      setSelectedTownship(null);
      return;
    }

    const fetchTownships = async () => {
      try {
        setIsLoadingAddress(true);
        const res = await getTownshipsByDistrict(selectedDistrict);
        setTownships(res || []);
        
        // Auto-select the township if it exists in the loaded list
        if (campaign.township && res?.some(t => t.id === campaign.township)) {
          setSelectedTownship(campaign.township);
        } else {
          setSelectedTownship(null);
        }
        
        setError(null);
      } catch (e: any) {
        console.error(e);
        setTownships([]);
        setError("Failed to load townships.");
      } finally {
        setIsLoadingAddress(false);
      }
    };

    fetchTownships();
  }, [selectedDistrict, campaign.township]);

  // --- Sync selectedTownship with react-hook-form ---
  useEffect(() => {
    if (selectedTownship) {
      setValue("townshipId", selectedTownship);
    }
  }, [selectedTownship, setValue]);

  // --- Submit with better error handling ---
  const onSubmit: SubmitHandler<UpdateCampaignForm> = async (data) => {
    if (!selectedTownship) {
      alert("Please select a township.");
      return;
    }

    try {
      // Create a clean payload without circular references
      const payload = {
        id: campaign.id,
        title: data.title,
        shortDescription: data.shortDescription,
        content: data.content,
        goalAmount: Number(data.goalAmount),
        durationInDays: Number(data.durationInDays),
        isOrganization: data.isOrganization,
        organizationName: data.organizationName || null,
        address: data.address,
        phone: data.phone,
        email: data.email,
        eventType: data.eventType,
        categoryIdList: data.categoryIds.map(Number),
        requestMessage: data.requestMessage,
        townshipId: selectedTownship,
        districtId: selectedDistrict,
        regionId: selectedRegion,
        // Include other required fields from campaign if needed
        status: campaign.status,
        currentAmount: campaign.currentAmount,
   
        updatedAt: new Date().toISOString(),
      };

      console.log("Payload to send:", payload);

      const formData = new FormData();
      
      // Method 1: Append as JSON string
      formData.append("campaign", JSON.stringify(payload));

      // Method 2: Or append individual fields (try this if method 1 doesn't work)
      // Object.entries(payload).forEach(([key, value]) => {
      //   if (value !== null && value !== undefined) {
      //     formData.append(key, value.toString());
      //   }
      // });

      // Handle file uploads
      if (data.photos && data.photos.length > 0) {
        Array.from(data.photos).forEach((file) => {
          formData.append("files", file);
        });
        console.log(`Added ${data.photos.length} photos`);
      }

      // Log FormData contents for debugging
      console.log("FormData contents:");
      for (let [key, value] of formData.entries()) {
        console.log(key, value);
      }

      // Make the API call
      const response = await securedClient().put(
        `/member/campaign/${campaign.id}`, 
        formData, 
        {
          headers: { 
            "Content-Type": "multipart/form-data",
          },
          timeout: 30000, // 30 seconds timeout
        }
      );

      console.log("Update response:", response.data);

      alert("✅ Campaign updated successfully!");
      window.location.reload();
      
    } catch (err: any) {
      console.error("Update error details:", err);
      console.error("Error response:", err.response?.data);
      
      let errorMessage = "Failed to update campaign. ";
      
      if (err.response?.status === 500) {
        errorMessage += "Server error (500). Please check the data and try again.";
      } else if (err.response?.data?.message) {
        errorMessage += err.response.data.message;
      } else if (err.message) {
        errorMessage += err.message;
      } else {
        errorMessage += "Please try again.";
      }
      
      alert(`❌ ${errorMessage}`);
      setError(errorMessage);
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-12 p-8 bg-white shadow-2xl rounded-xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Edit Campaign</h2>

      {error && (
        <div className={`p-3 mb-4 text-sm rounded-lg ${
          error.includes('Please select') 
            ? 'text-blue-700 bg-blue-100' 
            : 'text-red-700 bg-red-100'
        }`}>
          {error}
          <button 
            onClick={() => setError(null)} 
            className="float-right font-bold"
          >
            ×
          </button>
        </div>
      )}

      {isLoadingAddress && (
        <div className="p-3 mb-4 text-sm text-blue-700 bg-blue-100 rounded-lg">
          🔄 Loading address information...
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Information */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
          <input 
            type="text" 
            {...register("title", { required: "Title is required" })} 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
          />
          {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Short Description *</label>
          <input 
            type="text" 
            {...register("shortDescription", { required: "Short description is required" })} 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
          />
          {errors.shortDescription && <p className="text-red-600 text-sm mt-1">{errors.shortDescription.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
          <textarea 
            rows={4} 
            {...register("content", { required: "Content is required" })} 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
          />
          {errors.content && <p className="text-red-600 text-sm mt-1">{errors.content.message}</p>}
        </div>

        {/* Goal & Duration */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Goal Amount *</label>
            <input 
              type="number" 
              {...register("goalAmount", { 
                required: "Goal amount is required", 
                valueAsNumber: true, 
                min: { value: 1, message: "Goal amount must be at least 1" } 
              })} 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
            />
            {errors.goalAmount && <p className="text-red-600 text-sm mt-1">{errors.goalAmount.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration (Days) *</label>
            <input 
              type="number" 
              {...register("durationInDays", { 
                required: "Duration is required", 
                valueAsNumber: true, 
                min: { value: 1, message: "Duration must be at least 1 day" } 
              })} 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
            />
            {errors.durationInDays && <p className="text-red-600 text-sm mt-1">{errors.durationInDays.message}</p>}
          </div>
        </div>

        {/* Organization */}
        <div className="flex items-center gap-3 p-3 border rounded-lg">
          <input 
            type="checkbox" 
            {...register("isOrganization")} 
            id="isOrg" 
            className="rounded focus:ring-purple-500"
          />
          <label htmlFor="isOrg" className="text-gray-700 font-medium">Organization Campaign</label>
        </div>
        
        {isOrganization && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Organization Name</label>
            <input 
              type="text" 
              {...register("organizationName")} 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
            />
          </div>
        )}

        {/* Contact Information */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
          <input 
            type="text" 
            {...register("address", { required: "Address is required" })} 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
          />
          {errors.address && <p className="text-red-600 text-sm mt-1">{errors.address.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
            <input 
              type="tel" 
              {...register("phone", { required: "Phone is required" })} 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
            />
            {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input 
              type="email" 
              {...register("email", { 
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address"
                }
              })} 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
          </div>
        </div>

        {/* Request Message */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Request Message *</label>
          <textarea 
            rows={3}
            {...register("requestMessage", { required: "Request message is required" })} 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" 
          />
          {errors.requestMessage && <p className="text-red-600 text-sm mt-1">{errors.requestMessage.message}</p>}
        </div>

        {/* Location Selection */}
        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Location Information</h3>
          <p className="text-sm text-gray-600 mb-4">
            Please select your region and district to verify your township selection.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Region *</label>
              <select 
                value={selectedRegion ?? ""} 
                onChange={(e) => setSelectedRegion(Number(e.target.value) || null)} 
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select Region</option>
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">District *</label>
              <select 
                value={selectedDistrict ?? ""} 
                onChange={(e) => setSelectedDistrict(Number(e.target.value) || null)} 
                disabled={!selectedRegion}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
              >
                <option value="">{districts.length === 0 ? "Select region first" : "Select District"}</option>
                {districts.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Township *</label>
              <select 
                value={selectedTownship ?? ""} 
                onChange={(e) => setSelectedTownship(Number(e.target.value) || null)} 
                disabled={!selectedDistrict}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100"
              >
                <option value="">{townships.length === 0 ? "Select district first" : "Select Township"}</option>
                {townships.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          {selectedTownship && (
            <p className="text-sm text-green-600 mt-2">
              ✅ Selected township: {townships.find(t => t.id === selectedTownship)?.name || `ID: ${selectedTownship}`}
            </p>
          )}
        </div>

        {/* Categories */}
        <div className="border-t pt-6">
          <label className="block mb-2 text-sm font-medium text-gray-700">Categories *</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-2 p-2 border rounded-lg hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  value={cat.id} 
                  {...register("categoryIds", { required: "At least one category is required" })} 
                  className="rounded focus:ring-purple-500"
                />
                <span className="text-sm">{cat.name}</span>
              </label>
            ))}
          </div>
          {errors.categoryIds && <p className="text-red-600 text-sm mt-1">{errors.categoryIds.message}</p>}
        </div>

        {/* Event Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Event Type *</label>
          <select 
            {...register("eventType", { required: "Event type is required" })} 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="NORMAL">Normal</option>
            <option value="URGENT">Urgent</option>
          </select>
          {errors.eventType && <p className="text-red-600 text-sm mt-1">{errors.eventType.message}</p>}
        </div>

        {/* Photos */}
        <div className="border-t pt-6">
          <label className="block mb-1 text-sm font-medium text-gray-700">Upload New Photos (optional)</label>
          <p className="text-sm text-gray-500 mb-2">Select new images to replace existing ones</p>
          <input 
            type="file" 
            accept="image/*" 
            multiple 
            {...register("photos")} 
            className="w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100" 
          />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting} 
          className="w-full p-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
        >
          {isSubmitting ? "Updating Campaign..." : "Update Campaign"}
        </button>
      </form>
    </div>
  );
}