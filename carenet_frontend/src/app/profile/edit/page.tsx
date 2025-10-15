'use client';

import React, { useEffect, useState } from "react";
import { SignUpForm } from "@/app/dto/common";
import { updateMyProfile } from "@/app/client/anonymous/client";

export default function UpdateProfilePage() {
  const [form, setForm] = useState<SignUpForm>({
    name: "",
    email: "",
    password: "",
    address: "",
    township: 0,
    phone: "",
  });

  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Load existing user profile (replace with real API call)
  useEffect(() => {
    const fetchProfile = async () => {
      const fakeProfile = {
        name: "John Doe",
        email: "john@example.com",
        password: "",
        address: "Yangon, Myanmar",
        township: 12,
        phone: "0912345678",
      };
      setForm(fakeProfile);
      setProfilePreview("/default-avatar.png"); // optional default
    };
    fetchProfile();
  }, []);

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setProfilePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "township" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setLoading(true);

    try {
      if (!form.township) {
        setError("Township is required.");
        setLoading(false);
        return;
      }

      const response = await updateMyProfile(form, profileImage);
      console.log("Profile updated:", response);
      setSuccess(true);
    } catch (err: any) {
      console.error("Update error:", err);
      setError(err?.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-lg space-y-6"
      >
        <h1 className="text-2xl font-bold text-center text-blue-700">
          Update Profile
        </h1>

        {error && (
          <div className="p-3 bg-red-100 text-red-700 rounded-lg">{error}</div>
        )}
        {success && (
          <div className="p-3 bg-green-100 text-green-700 rounded-lg">
            Profile updated successfully!
          </div>
        )}

        <div className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full border rounded-lg p-3"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded-lg p-3"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="New Password (leave blank to keep current)"
            className="w-full border rounded-lg p-3"
            value={form.password}
            onChange={handleChange}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            className="w-full border rounded-lg p-3"
            value={form.address}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="township"
            placeholder="Township ID"
            className="w-full border rounded-lg p-3"
            value={form.township}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            className="w-full border rounded-lg p-3"
            value={form.phone}
            onChange={handleChange}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Profile Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleProfileImageChange}
              className="w-full border rounded-lg p-2"
            />
            {profilePreview && (
              <img
                src={profilePreview}
                alt="Preview"
                className="mt-3 w-32 h-32 object-cover rounded-full border mx-auto"
              />
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? "Updating..." : "Update Profile"}
        </button>
      </form>
    </div>
  );
}
