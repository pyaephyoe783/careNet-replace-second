"use client";
import React from "react";
import ProfileHeader from "./ProfileHeader";
import ProfileStats from "./ProfileStats";
import ProfileDetails from "./ProfileDetails";


export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-10 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-10 border border-gray-100">
        <ProfileHeader />
        <ProfileStats />
        <ProfileDetails />
      </div>
    </div>
  );
}
