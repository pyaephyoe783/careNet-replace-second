"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Heart,
  User,
  Home,
  Users,
  BarChart3,
  Menu,
  X,
  LogOut,
  PlusCircle,
  ChevronDown,
  Contact,
  Users2Icon,
  Sparkles,
  Globe,
  Bell,
  CreditCard,
  BookOpen
} from "lucide-react";
import { Button } from "../../app/client/ui/button";
import { authStore } from "@/app/store/auth-result.store";
import { useRouter, usePathname } from "next/navigation";

// Import your API function and types
import { getMyProfile } from "@/app/client/anonymous/client";
import { ProfileResult } from "@/app/dto/common";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);
  const [userProfile, setUserProfile] = useState<ProfileResult | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const { auth, clearAuth } = authStore();
  const isAuthenticated = !!auth;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch user profile data
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (isAuthenticated) {
        try {
          setProfileLoading(true);
          const profileData = await getMyProfile();
          setUserProfile(profileData);
        } catch (error) {
          console.error("Failed to fetch user profile:", error);
        } finally {
          setProfileLoading(false);
        }
      }
    };

    fetchUserProfile();
  }, [isAuthenticated]);

  const visitorLinks = [
    { href: "/", label: "Home", icon: Home, description: "Welcome to CareNet" },
    { href: "/categories", label: "Categories", icon: Heart, description: "Explore causes" },
    { href: "#aboutus", label: "About Us", icon: Users, description: "Our story" },
    { href: "#contact", label: "Contact", icon: Contact, description: "Get in touch" },
    { href: "/campaigns", label: "Campaigns", icon: Globe, description: "Discover projects" },
  ];

  const userLinks = [
    { href: "/member", label: "Dashboard", icon: BarChart3, description: "Your overview" },
    { href: "/categories", label: "Categories", icon: Heart, description: "Browse causes" },
    { href: "/member/myDonations", label: "My Donations", icon: CreditCard, description: "Giving history" },
    { href: "/member/campaign/CampaignList", label: "My Campaigns", icon: BookOpen, description: "Your projects" },
    { href: "/member/adminRequest", label: "Admin Request", icon: Users2Icon, description: "Support requests" },
  ];

  const linksToShow = isAuthenticated ? userLinks : visitorLinks;

  const handleLogout = () => {
    clearAuth();
    setUserProfile(null);
    setIsMenuOpen(false);
    setIsProfileOpen(false);
    router.push("/");
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const handleScrollToSection = (id: string) => {
    if (id.startsWith("#")) {
      const section = document.querySelector(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(id);
    }
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Get user display name
  const getUserDisplayName = () => {
    if (profileLoading) return "Loading...";
    if (userProfile?.name) return userProfile.name;
    return "User";
  };

  // Get user email
  const getUserEmail = () => {
    if (userProfile?.email) return userProfile.email;
    return "";
  };

  // Get user role display text
  const getUserRole = () => {
    if (userProfile?.role) {
      return userProfile.role === "ADMIN" ? "Administrator" : "Member";
    }
    return "Member";
  };

  return (
    <>
      {/* Navigation Bar - Content Width Only */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-xl shadow-2xl border-b border-gray-100/50" 
          : "bg-gradient-to-r from-white/95 via-blue-50/95 to-white/95 backdrop-blur-xl border-b border-gray-100/30"
      }`}>
        {/* Navigation Content - Wider container */}
        <div className="max-w-[1920px] mx-auto px-8 lg:px-12 xl:px-16">
          <div className="flex justify-between items-center h-20">
            {/* Logo - More spacing */}
            <Link 
              href="/" 
              className="flex items-center gap-4 group relative mr-12"
              onClick={handleLinkClick}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"></div>
                <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300">
                  <Heart size={36} className="drop-shadow-md" />
                </div>
                <Sparkles 
                  size={14} 
                  className="absolute -top-1 -right-1 text-yellow-300 animate-pulse" 
                  fill="currentColor"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                  CareNet
                </span>
                <span className="text-xs text-gray-500 font-medium -mt-1 opacity-80">
                  Community • Hope • Impact
                </span>
              </div>
            </Link>

            {/* Desktop Navigation - Wider spacing */}
            <div className="hidden xl:flex items-center gap-12 flex-1">
              {/* Navigation Links - More spacing between items */}
              <div className="flex gap-3 flex-1 justify-center">
                {linksToShow.map((link) => {
                  const Icon = link.icon;
                  const isActive = isActiveLink(link.href);
                  return (
                    <button
                      key={link.href}
                      onClick={() => handleScrollToSection(link.href)}
                      className={`relative flex items-center gap-3 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 group min-w-[140px] justify-center ${
                        isActive
                          ? "text-blue-600 bg-blue-50 shadow-inner border border-blue-100"
                          : "text-gray-600 hover:text-blue-600 hover:bg-blue-50/50 hover:border hover:border-blue-50"
                      }`}
                    >
                      <Icon size={22} className={`transition-transform group-hover:scale-110 ${
                        isActive ? "text-blue-500" : "text-gray-400 group-hover:text-blue-400"
                      }`} />
                      <span className="text-base">{link.label}</span>
                      {isActive && (
                        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons - More spacing */}
              <div className="flex items-center gap-6 pl-8 border-l border-gray-200">
                {!isAuthenticated ? (
                  <>
                    <Link href="/login">
                      <Button
                        variant="outline"
                        className="rounded-2xl px-8 py-3 text-base font-semibold border-2 border-gray-300 hover:border-blue-400 hover:text-blue-600 hover:shadow-md transition-all duration-300 hover:scale-105 min-w-[120px]"
                      >
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button
                        variant="gradient"
                        className="rounded-2xl px-8 py-3 text-base font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 min-w-[140px]"
                      >
                        Join Free
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    {/* Notification Bell */}
                    <button className="relative p-4 rounded-2xl hover:bg-blue-50 transition-all duration-300 group">
                      <Bell size={24} className="text-gray-600 group-hover:text-blue-600 transition-colors" />
                      {notificationCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
                          {notificationCount}
                        </span>
                      )}
                    </button>

                    {/* Start Campaign Button */}
                    <Link href="/member/campaign/create">
                      <Button
                        variant="gradient"
                        className="rounded-2xl px-8 py-3 text-base font-semibold bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-3 min-w-[160px]"
                      >
                        <PlusCircle size={22} />
                        Create Campaign
                      </Button>
                    </Link>

                    {/* Profile Dropdown */}
                    <div className="relative">
                      <Button
                        variant="ghost"
                        className="flex items-center gap-4 rounded-2xl px-5 py-3 hover:bg-blue-50 transition-all duration-300 group min-w-[200px]"
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                      >
                        <div className="relative">
                          {/* User Profile Image or Default Avatar */}
                          {userProfile?.profileImage ? (
                            <img 
                              src={userProfile.profileImage} 
                              alt={getUserDisplayName()}
                              className="w-12 h-12 rounded-2xl object-cover shadow-lg group-hover:shadow-xl transition-all"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all">
                              <User size={24} className="text-white" />
                            </div>
                          )}
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                        </div>
                        <div className="flex flex-col items-start flex-1">
                          <span className="text-sm font-semibold text-gray-900 truncate">
                            {getUserDisplayName()}
                          </span>
                          <span className="text-xs text-gray-500 truncate">
                            {getUserRole()}
                          </span>
                        </div>
                        <ChevronDown
                          size={18}
                          className={`text-gray-400 transition-transform duration-300 flex-shrink-0 ${
                            isProfileOpen ? "rotate-180" : ""
                          }`}
                        />
                      </Button>

                      {isProfileOpen && (
                        <div className="absolute right-0 top-16 w-72 bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100/50 py-3 animate-fadeIn overflow-hidden">
                          {/* Profile Header */}
                          <div className="px-5 py-4 border-b border-gray-100/50 bg-gradient-to-r from-blue-50 to-purple-50/30">
                            <div className="flex items-center gap-4">
                              {userProfile?.profileImage ? (
                                <img 
                                  src={userProfile.profileImage} 
                                  alt={getUserDisplayName()}
                                  className="w-14 h-14 rounded-2xl object-cover shadow-lg"
                                />
                              ) : (
                                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                                  <User size={28} className="text-white" />
                                </div>
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 text-lg truncate">
                                  {getUserDisplayName()}
                                </p>
                                <p className="text-sm text-gray-500 truncate">
                                  {getUserEmail()}
                                </p>
                                <p className="text-xs text-blue-600 font-medium mt-1">
                                  {getUserRole()}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Menu Items */}
                          <div className="py-2">
                            <Link
                              href="/profile"
                              className="flex items-center gap-4 px-5 py-3 text-gray-700 hover:bg-blue-50 transition-all duration-200 group"
                              onClick={() => setIsProfileOpen(false)}
                            >
                              <User size={20} className="text-gray-400 group-hover:text-blue-500 flex-shrink-0" />
                              <span className="text-base">My Profile</span>
                            </Link>
                            <div className="border-t border-gray-100/50 my-2"></div>
                            <button
                              onClick={handleLogout}
                              className="flex items-center gap-4 px-5 py-3 text-red-600 hover:bg-red-50 w-full text-left transition-all duration-200 group"
                            >
                              <LogOut size={20} className="group-hover:scale-110 transition-transform flex-shrink-0" />
                              <span className="text-base">Logout</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="xl:hidden flex items-center gap-4">
              {isAuthenticated && (
                <button className="relative p-4 rounded-2xl hover:bg-blue-50 transition-all">
                  <Bell size={24} className="text-gray-600" />
                  {notificationCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      {notificationCount}
                    </span>
                  )}
                </button>
              )}
              <Button
                variant="ghost"
                className="p-4 rounded-2xl hover:bg-blue-50 transition-all"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu - Full Width */}
        {isMenuOpen && (
          <div className="xl:hidden absolute top-20 left-0 right-0 bg-white/98 backdrop-blur-2xl border-b border-gray-100/50 shadow-2xl animate-slideDown">
            <div className="max-w-[1920px] mx-auto px-8 py-8">
              {/* User Info in Mobile Menu */}
              {isAuthenticated && userProfile && (
                <div className="flex items-center gap-5 px-5 py-5 mb-6 bg-gradient-to-r from-blue-50 to-purple-50/30 rounded-2xl">
                  {userProfile?.profileImage ? (
                    <img 
                      src={userProfile.profileImage} 
                      alt={getUserDisplayName()}
                      className="w-16 h-16 rounded-2xl object-cover shadow-lg"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                      <User size={28} className="text-white" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-xl">
                      {getUserDisplayName()}
                    </p>
                    <p className="text-base text-gray-500 truncate">
                      {getUserEmail()}
                    </p>
                    <p className="text-sm text-blue-600 font-medium mt-1">
                      {getUserRole()}
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Links - More spacing */}
              <div className="space-y-3 mb-8">
                {linksToShow.map((link) => {
                  const Icon = link.icon;
                  const isActive = isActiveLink(link.href);
                  return (
                    <button
                      key={link.href}
                      onClick={() => handleScrollToSection(link.href)}
                      className={`flex items-center gap-5 px-5 py-5 rounded-2xl w-full text-left transition-all duration-200 group ${
                        isActive
                          ? "bg-blue-50 text-blue-600 shadow-inner border border-blue-100"
                          : "text-gray-700 hover:bg-blue-50 hover:text-blue-600 hover:border hover:border-blue-50"
                      }`}
                    >
                      <div className={`p-3 rounded-xl transition-all duration-200 ${
                        isActive 
                          ? "bg-blue-100 text-blue-600" 
                          : "bg-gray-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-500"
                      }`}>
                        <Icon size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-xl">{link.label}</div>
                        <div className="text-base text-gray-500">{link.description}</div>
                      </div>
                      {isActive && (
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Action Buttons - More spacing */}
              <div className="space-y-4 pt-8 border-t border-gray-100/50">
                {!isAuthenticated ? (
                  <>
                    <Link href="/login" onClick={handleLinkClick}>
                      <Button
                        variant="outline"
                        className="w-full justify-center rounded-2xl py-5 text-lg font-semibold border-2 border-gray-300 hover:border-blue-400 hover:text-blue-600 transition-all"
                      >
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register" onClick={handleLinkClick}>
                      <Button
                        variant="gradient"
                        className="w-full justify-center rounded-2xl py-5 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg transition-all"
                      >
                        Join CareNet
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/member/campaign/create" onClick={handleLinkClick}>
                      <Button
                        variant="gradient"
                        className="w-full justify-center rounded-2xl py-5 text-lg font-semibold bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 shadow-lg transition-all flex items-center gap-4"
                      >
                        <PlusCircle size={24} />
                        Start Campaign
                      </Button>
                    </Link>
                    <div className="grid grid-cols-2 gap-4">
                      <Link href="/profile" onClick={handleLinkClick}>
                        <Button
                          variant="outline"
                          className="w-full justify-center rounded-2xl py-4 text-base font-semibold border-2 border-gray-300 hover:border-blue-400 hover:text-blue-600 transition-all flex items-center gap-3"
                        >
                          <User size={20} />
                          Profile
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        className="w-full justify-center rounded-2xl py-4 text-base font-semibold text-red-600 hover:bg-red-50 transition-all flex items-center gap-3"
                        onClick={handleLogout}
                      >
                        <LogOut size={20} />
                        Logout
                      </Button>
                    </div>
                  </>
                )}
              </div>

              {/* Footer */}
              <div className="pt-8 mt-8 border-t border-gray-100/50 text-center">
                <p className="text-base text-gray-500">
                  Making the world better, together 🌍
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer for fixed navigation */}
      <div className="h-20"></div>
    </>
  );
};

export default Navigation;