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
  BookOpen,
} from "lucide-react";
import { Button } from "../../app/client/ui/button";
import { authStore } from "@/app/store/auth-result.store";
import { useRouter, usePathname } from "next/navigation";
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

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch profile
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

  // Navigation links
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

  // Helpers
  const handleLogout = () => {
    clearAuth();
    setUserProfile(null);
    setIsMenuOpen(false);
    setIsProfileOpen(false);
    router.push("/");
  };

  const handleScrollToSection = (href: string) => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);

    if (href.startsWith("#")) {
      // Check if we are already on the root page.
      if (pathname === "/") {
        // If on the root page, just scroll.
        const section = document.querySelector(href);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        // If on another page, navigate to the root page with the hash.
        router.push(`/${href}`);
      }
    } else {
      // Regular client-side navigation
      router.push(href);
    }
  };

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    // Check for hash links (only active on the homepage if the hash matches)
    if (href.startsWith("#")) {
      return pathname === "/" && window.location.hash === href;
    }
    return pathname.startsWith(href);
  };

  const getUserDisplayName = () => {
    if (profileLoading) return "Loading...";
    if (userProfile?.name) return userProfile.name;
    return "User";
  };

  const getUserEmail = () => userProfile?.email || "";
  const getUserRole = () => (userProfile?.role === "ADMIN" ? "Administrator" : "Member");

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full h-20 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-100"
            : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 h-full">
          <div className="flex justify-between items-center h-full">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" onClick={() => setIsMenuOpen(false)}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur-md opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 text-white p-2.5 rounded-xl shadow-xl transform group-hover:scale-105 transition-transform duration-300">
                  <Heart size={28} className="drop-shadow-sm" />
                </div>
                <Sparkles size={12} className="absolute -top-1 -right-1 text-yellow-300 animate-pulse" fill="currentColor" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-purple-700">
                  CareNet
                </span>
                <span className="text-xs text-gray-500 font-medium opacity-80 mt-0.5">Community • Hope • Impact</span>
              </div>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden xl:flex items-center h-full gap-8">
              <div className="flex h-full gap-1">
                {linksToShow.map((link) => {
                  const Icon = link.icon;
                  const isActive = isActiveLink(link.href);
                  return (
                    <button
                      key={link.href}
                      onClick={() => handleScrollToSection(link.href)}
                      className={`relative flex items-center h-full px-5 font-medium transition-all duration-300 group ${
                        isActive
                          ? "text-blue-600"
                          : "text-gray-600 hover:text-blue-600"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon size={18} className={`transition-colors ${isActive ? "text-blue-500" : "text-gray-400 group-hover:text-blue-500"}`} />
                        <span className="text-sm">{link.label}</span>
                      </span>
                      {isActive && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-t-lg shadow-inner-lg"></div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Profile & Buttons */}
              <div className="flex items-center gap-4 pl-8 border-l border-gray-100">
                {!isAuthenticated ? (
                  <>
                    <Link href="/login">
                      <Button variant="outline" className="rounded-full px-6 py-2 text-sm font-semibold border-gray-300 hover:bg-blue-50">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button variant="gradient" className="rounded-full px-6 py-2 text-sm font-semibold">
                        Join Free
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <button className="relative p-2 rounded-full hover:bg-blue-50 transition-colors">
                      <Bell size={20} className="text-gray-600" />
                      {notificationCount > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold ring-2 ring-white animate-pulse">
                          {notificationCount}
                        </span>
                      )}
                    </button>

                    <Link href="/member/campaign/create">
                      <Button variant="gradient" className="rounded-full px-4 py-2 text-sm font-semibold flex items-center gap-2">
                        <PlusCircle size={18} /> Campaign
                      </Button>
                    </Link>

                    <div className="relative">
                      <button
                        className="flex items-center gap-3 rounded-full pr-2 py-1.5 pl-3 hover:bg-blue-50 transition-all duration-200 group border border-transparent hover:border-blue-200"
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                      >
                        {userProfile?.profileImage ? (
                          <img src={userProfile.profileImage} alt={getUserDisplayName()} className="w-8 h-8 rounded-full object-cover shadow-md" />
                        ) : (
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-md">
                            <User size={16} className="text-white" />
                          </div>
                        )}
                        <div className="flex flex-col items-start leading-none hidden sm:flex">
                          <span className="text-sm font-semibold text-gray-900 truncate max-w-[100px]">{getUserDisplayName()}</span>
                          <span className="text-xs text-gray-500 truncate">{getUserRole()}</span>
                        </div>
                        <ChevronDown size={16} className={`text-gray-400 transition-transform ${isProfileOpen ? "rotate-180" : ""}`} />
                      </button>

                      {isProfileOpen && (
                        <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fadeIn z-50">
                          <div className="px-4 py-3 border-b border-gray-100/50 flex items-center gap-3">
                            {userProfile?.profileImage ? (
                              <img src={userProfile.profileImage} alt={getUserDisplayName()} className="w-10 h-10 rounded-full object-cover shadow-md" />
                            ) : (
                              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-md">
                                <User size={20} className="text-white" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-gray-900 text-base truncate">{getUserDisplayName()}</p>
                              <p className="text-xs text-blue-600 font-medium mt-0.5">{getUserRole()}</p>
                            </div>
                          </div>
                          <div className="py-1">
                            <Link href="/profile" className="flex items-center gap-3 px-4 py-2 text-gray-700 text-sm hover:bg-blue-50 transition-colors" onClick={() => setIsProfileOpen(false)}>
                              <User size={18} className="text-blue-500" /> My Profile
                            </Link>
                            <div className="border-t border-gray-100 my-1"></div>
                            <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2 text-red-600 text-sm hover:bg-red-50 w-full text-left transition-colors">
                              <LogOut size={18} className="text-red-500" /> Logout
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
                <button className="relative p-2 rounded-full hover:bg-blue-50 transition-colors">
                  <Bell size={24} className="text-gray-600" />
                  {notificationCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold ring-2 ring-white">
                      {notificationCount}
                    </span>
                  )}
                </button>
              )}
              <Button variant="ghost" className="p-2 rounded-full hover:bg-blue-50 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="xl:hidden w-full bg-white shadow-xl border-t border-gray-100 absolute top-20 left-0 animate-slideDown">
            <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-4 flex flex-col gap-1">
              {linksToShow.map((link) => {
                const Icon = link.icon;
                const isActive = isActiveLink(link.href);
                return (
                  <button
                    key={link.href}
                    onClick={() => handleScrollToSection(link.href)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-lg w-full text-left transition-all duration-200 text-sm font-medium ${
                      isActive
                        ? "bg-blue-50 text-blue-600 border border-blue-100"
                        : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    <Icon size={18} className={`${isActive ? "text-blue-500" : "text-gray-500"}`} />
                    {link.label}
                  </button>
                );
              })}

              {isAuthenticated && (
                <div className="mt-2 pt-2 border-t border-gray-100 flex flex-col gap-2">
                  <Link href="/profile">
                    <Button variant="outline" className="w-full rounded-lg py-3 text-sm">Profile</Button>
                  </Link>
                  <Button variant="ghost" className="w-full rounded-lg py-3 text-sm text-red-600 hover:bg-red-50" onClick={handleLogout}>
                    <LogOut size={18} /> <span className="ml-2">Logout</span>
                  </Button>
                </div>
              )}
               {!isAuthenticated && (
                <div className="mt-2 pt-2 border-t border-gray-100 flex flex-col gap-2">
                  <Link href="/login">
                      <Button variant="outline" className="w-full rounded-lg py-3 text-sm">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button variant="gradient" className="w-full rounded-lg py-3 text-sm">
                        Join Free
                      </Button>
                    </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      <div className="h-20"></div>
    </>
  );
};

export default Navigation;