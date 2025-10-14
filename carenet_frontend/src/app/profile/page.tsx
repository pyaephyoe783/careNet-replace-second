"use client";

import React, { useEffect, useState } from "react";
// import EditUserForm from "./editUserForm";

import {
  getAllRegions,
  getADistrictsByRegion,
  getTownshipsByDistrict,
  getMyProfile,
} from "@/app/client/anonymous/client";
import { ProfileResult } from "@/app/dto/common";
import {
  Loader2,
  Mail,
  Phone,
  MapPin,
  User,
  ShieldCheck,
  Globe2,
} from "lucide-react";
import Link from "next/link";
import EditUserForm from "./edit/page";

interface Region {
  id: number;
  name: string;
}
interface District {
  id: number;
  name: string;
}
interface Township {
  id: number;
  name: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileResult | null>(null);
  const [regionName, setRegionName] = useState("");
  const [districtName, setDistrictName] = useState("");
  const [townshipName, setTownshipName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProfileDetails() {
      try {
        const data = await getMyProfile();
        setProfile(data);

        // Fetch region/district/township names
        const regions = await getAllRegions();
        const region = regions.find((r: Region) => r.id === data.regionId);
        setRegionName(region?.name || "Unknown Region");

        const districts = await getADistrictsByRegion(data.regionId);
        const district = districts.find(
          (d: District) => d.id === data.districtId
        );
        setDistrictName(district?.name || "Unknown District");

        const townships = await getTownshipsByDistrict(data.districtId);
        const township = townships.find(
          (t: Township) => t.id === data.townshipId
        );
        setTownshipName(township?.name || "Unknown Township");
      } catch (err) {
        console.error("Failed to load profile:", err);
        setError("Unable to load profile information.");
      } finally {
        setLoading(false);
      }
    }
    fetchProfileDetails();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-96">
        <Loader2 size={48} className="animate-spin text-blue-500" />
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-600 text-lg font-medium mt-10">
        {error}
      </div>
    );

  if (!profile)
    return (
      <div className="text-center text-gray-600 text-lg mt-10">
        No profile data found.
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16 px-4">
      <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur-lg border border-blue-100 shadow-2xl rounded-3xl p-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          {profile.profileImage ? (
            <img
              src={profile.profileImage}
              alt={profile.name}
              className="w-32 h-32 rounded-full object-cover shadow-md border-4 border-white mb-4"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-5xl font-bold shadow-md mb-4">
              {profile.name?.charAt(0).toUpperCase() ?? "U"}
            </div>
          )}

          <h1 className="text-3xl font-bold text-gray-800 mb-1">
            {profile.name}
          </h1>
          <p className="text-gray-500 text-lg flex items-center gap-2">
            <ShieldCheck className="text-blue-500" size={20} />
            {profile.role}
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8"></div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700 text-lg">
          <div className="flex items-center gap-3">
            <Mail className="text-blue-600" /> {profile.email}
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-green-600" /> {profile.phone}
          </div>
          <div className="flex items-center gap-3 sm:col-span-2">
            <MapPin className="text-red-600" /> {profile.address}
          </div>
        </div>

        {/* Region Info */}
        <div className="mt-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-6 shadow-inner">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Globe2 className="text-blue-600" /> Location Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-700">
            <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
              <p className="font-semibold text-gray-900">Region</p>
              <p className="text-gray-600">{regionName}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
              <p className="font-semibold text-gray-900">District</p>
              <p className="text-gray-600">{districtName}</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 text-center">
              <p className="font-semibold text-gray-900">Township</p>
              <p className="text-gray-600">{townshipName}</p>
            </div>
          </div>
        </div>

        {/* Account Status */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-lg">
            Account Status:{" "}
            {profile.enabled ? (
              <span className="text-green-600 font-semibold">Active ✅</span>
            ) : (
              <span className="text-red-600 font-semibold">Disabled ❌</span>
            )}
          </p>
        </div>
        <Link href="/profile/update">Edit</Link>
        
      </div>
    </div>
  );
}
