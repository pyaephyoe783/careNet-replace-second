"use client";

import React, { JSX, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AddressResult, SignUpForm as SignUpFormType } from "../dto/common";
import { getADistrictsByRegion, getAllRegions, getTownshipsByDistrict, signUpRequest } from "../client/anonymous/client";
import { Eye, EyeOff, User, Mail, Lock, MapPin, Phone, Camera, Sparkles, Heart } from "lucide-react";

export default function SignUpForm(): JSX.Element {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [regions, setRegions] = useState<AddressResult[]>([]);
  const [districts, setDistricts] = useState<AddressResult[]>([]);
  const [townships, setTownships] = useState<AddressResult[]>([]);

  const [selectedRegion, setSelectedRegion] = useState<number | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);
  const [selectedTownship, setSelectedTownship] = useState<number | null>(null);

  // Fetch regions
  const fetchRegions = useCallback(async () => {
    try {
      const result = await getAllRegions();
      setRegions(result ?? []);
    } catch (e) {
      console.error(e);
      setError("Failed to load regions.");
    }
  }, []);

  useEffect(() => {
    fetchRegions();
  }, [fetchRegions]);

  // Fetch districts
  useEffect(() => {
    if (selectedRegion === null) {
      setDistricts([]);
      setSelectedDistrict(null);
      setTownships([]);
      setSelectedTownship(null);
      return;
    }
    const fetchDistricts = async () => {
      try {
        const result = await getADistrictsByRegion(selectedRegion);
        setDistricts(result ?? []);
        setSelectedDistrict(null);
        setTownships([]);
        setSelectedTownship(null);
      } catch (e) {
        console.error(e);
        setError("Failed to load districts.");
      }
    };
    fetchDistricts();
  }, [selectedRegion]);

  // Fetch townships
  useEffect(() => {
    if (selectedDistrict === null) {
      setTownships([]);
      setSelectedTownship(null);
      return;
    }
    const fetchTownships = async () => {
      try {
        const result = await getTownshipsByDistrict(selectedDistrict);
        setTownships(result ?? []);
        setSelectedTownship(null);
      } catch (e) {
        console.error(e);
        setError("Failed to load townships.");
      }
    };
    fetchTownships();
  }, [selectedDistrict]);

  // Handle profile image change
  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle submit
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setIsLoading(true);

    try {
      if (!selectedTownship) {
        setError("Please select a township.");
        setIsLoading(false);
        return;
      }

      const form: SignUpFormType = {
        email,
        name,
        password,
        address,
        township: selectedTownship,
        phone,
      };

      const response = await signUpRequest(form, profileImage);

      if (response?.status === 200) {
        setSuccess(true);
        setEmail("");
        setName("");
        setPassword("");
        setPhone("");
        setAddress("");
        setProfileImage(null);
        setProfilePreview(null);
        setSelectedRegion(null);
        setSelectedDistrict(null);
        setSelectedTownship(null);
        setDistricts([]);
        setTownships([]);
      } else {
        setError("Signup failed. Please try again.");
      }
    } catch (err) {
      console.error("Signup Error:", err);
      setError((err as Error)?.message ?? "An unknown error occurred during signup.");
      setSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-4xl w-full">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100/50 overflow-hidden">
          
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-md"></div>
                <Heart className="relative text-white p-2 rounded-2xl" size={40} />
                <Sparkles className="absolute -top-1 -right-1 text-yellow-300" size={16} fill="currentColor" />
              </div>
              <h1 className="text-4xl font-black text-white">CareNet</h1>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Join Our Community</h2>
            <p className="text-blue-100 text-lg">Create your account and start making a difference</p>
          </div>

          <div className="p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm flex items-center gap-3 animate-shake">
                <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-500 text-sm font-bold">!</span>
                </div>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm flex items-center gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-500 text-sm font-bold">✓</span>
                </div>
                <span>Signup successful! You can now log in.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profile Image Upload */}
              <div className="flex justify-center">
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl border-4 border-white shadow-lg bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center overflow-hidden">
                    {profilePreview ? (
                      <img src={profilePreview} alt="Profile preview" className="w-full h-full object-cover" />
                    ) : (
                      <User size={32} className="text-gray-400" />
                    )}
                  </div>
                  <label htmlFor="profileImage" className="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:bg-blue-700 transition-colors">
                    <Camera size={16} className="text-white" />
                    <input
                      id="profileImage"
                      type="file"
                      onChange={handleProfileImageChange}
                      className="hidden"
                      accept="image/*"
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <User size={16} className="text-blue-600" />
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="Enter your full name" 
                    required 
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Mail size={16} className="text-blue-600" />
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="Enter your email" 
                    required 
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white"
                  />
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Lock size={16} className="text-blue-600" />
                    Password
                  </label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)} 
                      placeholder="Create a password" 
                      required 
                      className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Phone Field */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Phone size={16} className="text-blue-600" />
                    Phone Number
                  </label>
                  <input 
                    type="tel" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                    placeholder="Enter your phone number" 
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white"
                  />
                </div>
              </div>

              {/* Address Field */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <MapPin size={16} className="text-blue-600" />
                  Address
                </label>
                <input 
                  type="text" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  placeholder="Enter your full address" 
                  required 
                  className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white"
                />
              </div>

              {/* Location Selection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Region</label>
                  <select 
                    value={selectedRegion ?? ""} 
                    onChange={(e) => setSelectedRegion(Number(e.target.value) || null)} 
                    required 
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white"
                  >
                    <option value="" disabled>Select Region</option>
                    {regions.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">District</label>
                  <select 
                    value={selectedDistrict ?? ""} 
                    onChange={(e) => setSelectedDistrict(Number(e.target.value) || null)} 
                    required 
                    disabled={!selectedRegion}
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="" disabled>Select District</option>
                    {districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Township</label>
                  <select 
                    value={selectedTownship ?? ""} 
                    onChange={(e) => setSelectedTownship(Number(e.target.value) || null)} 
                    required 
                    disabled={!selectedDistrict}
                    className="w-full p-4 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >
                    <option value="" disabled>Select Township</option>
                    {townships.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <User size={20} />
                    Create Account
                  </>
                )}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link 
                  href="/login" 
                  className="font-semibold text-blue-600 hover:text-blue-700 transition-colors underline hover:no-underline"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50/50 border-t border-gray-100 p-4 text-center">
            <p className="text-xs text-gray-500">
              By creating an account, you agree to our{" "}
              <Link href="/terms" className="text-blue-600 hover:text-blue-700">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-blue-600 hover:text-blue-700">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}