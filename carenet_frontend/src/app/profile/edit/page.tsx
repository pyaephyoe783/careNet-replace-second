"use client";

import React, { useEffect, useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { getAllRegions, getMyProfile, updateMyProfile } from "@/app/client/anonymous/client";

export type EditUserFormInputs = {
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string;
  township: number;
  profileImage?: File | null;
};

export default function EditUserForm() {
  const [regions, setRegions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, setValue, watch, reset } = useForm<EditUserFormInputs>();

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load regions
        const regionsRes = await getAllRegions();
        setRegions(regionsRes.map(r => r.name));

        // Load user profile
        const profile = await getMyProfile();
        console.log("👤 Profile loaded:", profile);

        // Pre-fill form
        reset({
          name: profile.name || "",
          email: profile.email || "",
          phone: profile.phone || "",
          address: profile.address || "",
          township: Number(profile.township) || 1, // default 1
          password: ""
        });
      } catch (err) {
        console.error("❌ Failed to load data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [reset]);

  const onSubmit: SubmitHandler<EditUserFormInputs> = async (data) => {
    setSubmitting(true);
    try {
      console.log("📤 Submitting data:", data);

      const formData = new FormData();
      const payload = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        address: data.address,
        township: Number(data.township) || 1,
        password: data.password
      };

      formData.append("form", new Blob([JSON.stringify(payload)], { type: "application/json" }));
      if (data.profileImage) formData.append("profileImage", data.profileImage);

      const result = await updateMyProfile(payload, data.profileImage || null);
      console.log("✅ Backend Response:", result);

      alert("User updated successfully!");
    } catch (error: any) {
      console.error("❌ Update failed:", error);
      alert(`Update failed: ${error.response?.data?.message || "Check console for details"}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md text-center">Loading...</div>;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Edit User Profile</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name *</label>
          <input type="text" {...register("name", { required: true })} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email *</label>
          <input type="email" {...register("email", { required: true })} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input type="text" {...register("phone")} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <input type="text" {...register("address")} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Township *</label>
          <input type="number" {...register("township", { required: true })} className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input type="password" {...register("password")} placeholder="Leave blank to keep current password" className="w-full p-2 border rounded" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Profile Image</label>
          <input type="file" {...register("profileImage")} className="w-full p-2 border rounded" />
        </div>

        <button type="submit" disabled={submitting} className="w-full bg-blue-500 text-white p-3 rounded hover:bg-blue-600 disabled:bg-gray-400">
          {submitting ? "Updating..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
}
