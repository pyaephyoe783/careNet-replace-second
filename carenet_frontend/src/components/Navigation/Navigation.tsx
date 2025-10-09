"use client";
import React, { useState } from "react";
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
  Contact
} from "lucide-react";
import { Button } from "../../app/client/ui/button";
import { authStore } from "@/app/store/auth-result.store";
import { useRouter } from "next/navigation";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const router = useRouter();

  const { auth, clearAuth } = authStore();
  const isAuthenticated = !!auth;

  const visitorLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/categories", label: "Categories", icon: Heart },
    { href: "#aboutus", label: "About Us", icon: Users },
    { href: "#contact", label: "Contact Us", icon: Contact },
  ];

  const userLinks = [
    { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
    { href: "/categories", label: "Categories", icon: Heart },
    { href: "/donations", label: "My Donations", icon: Heart },
    { href: "#aboutus", label: "My Campaign", icon: Users },
  ];

  const linksToShow = isAuthenticated ? userLinks : visitorLinks;

  const handleLogout = () => {
    clearAuth();
    setIsMenuOpen(false);
    setIsProfileOpen(false);
    router.push("/anonymous");
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  // ✅ New Function — Smooth Scroll Handler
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

  return (
    <nav className="bg-gradient-to-r from-white via-blue-50 to-white backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-5">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-md opacity-75 group-hover:opacity-100 transition-all"></div>
              <Heart
                size={44}
                className="relative bg-gradient-to-r from-blue-500 to-purple-600 text-white p-2 rounded-full shadow-md transform group-hover:scale-110 transition-transform"
              />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
              CareNet
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex gap-8">
              {linksToShow.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.href}
                    onClick={() => handleScrollToSection(link.href)}
                    className="relative flex items-center gap-2 font-medium text-gray-600 hover:text-blue-600 transition-all duration-300 group text-lg"
                  >
                    <Icon size={20} />
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
                  </button>
                );
              })}
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-5">
              {!isAuthenticated ? (
                <>
                  <Link href="/login">
                    <Button
                      variant="outline"
                      className="rounded-full px-7 py-2 text-lg border-gray-300 hover:border-blue-500 hover:text-blue-600 hover:shadow-md transition-all"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button
                      variant="gradient"
                      className="rounded-full px-7 py-2 text-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-md hover:shadow-lg transition-all"
                    >
                      Sign Up
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/member/campaign/create">
                    <Button
                      variant="gradient"
                      className="rounded-full px-7 py-2 text-lg bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 shadow-md hover:shadow-lg flex items-center gap-3"
                    >
                      <PlusCircle size={20} />
                      Start Campaign
                    </Button>
                  </Link>

                  {/* Profile */}
                  <div className="relative">
                    <Button
                      variant="ghost"
                      className="flex items-center gap-3 rounded-full px-4 py-2 hover:bg-blue-50 text-lg transition-all"
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-sm">
                        <User size={20} className="text-white" />
                      </div>
                      <ChevronDown
                        size={20}
                        className={`transition-transform ${
                          isProfileOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Button>

                    {isProfileOpen && (
                      <div className="absolute right-0 top-14 w-56 bg-white rounded-2xl shadow-xl border border-blue-100 py-3 text-lg animate-fadeIn">
                        <Link
                          href="/profile"
                          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <User size={20} />
                          Profile
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 w-full text-left transition-colors"
                        >
                          <LogOut size={20} />
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              className="p-3 rounded-lg hover:bg-blue-50 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-gradient-to-b from-white/95 to-blue-50 backdrop-blur-md border-b border-gray-100 shadow-lg animate-fadeIn">
            <div className="container mx-auto px-4 py-5">
              <div className="space-y-3 mb-5">
                {linksToShow.map((link) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={link.href}
                      onClick={() => handleScrollToSection(link.href)}
                      className="flex items-center gap-4 px-4 py-4 rounded-xl text-gray-700 hover:bg-blue-100 hover:text-blue-600 transition-all duration-200 font-medium text-lg w-full text-left"
                    >
                      <Icon size={24} />
                      {link.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4 pt-5 border-t border-gray-100">
                {!isAuthenticated ? (
                  <>
                    <Link href="/login" onClick={handleLinkClick}>
                      <Button
                        variant="outline"
                        className="w-full justify-center rounded-xl py-4 text-lg hover:border-blue-500 hover:text-blue-600"
                      >
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register" onClick={handleLinkClick}>
                      <Button
                        variant="gradient"
                        className="w-full justify-center rounded-xl py-4 text-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      >
                        Sign Up
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/campaigns/create" onClick={handleLinkClick}>
                      <Button
                        variant="gradient"
                        className="w-full justify-center rounded-xl py-4 text-lg bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 flex items-center gap-3"
                      >
                        <PlusCircle size={22} />
                        Start Campaign
                      </Button>
                    </Link>
                    <Link href="/profile" onClick={handleLinkClick}>
                      <Button
                        variant="outline"
                        className="w-full justify-center rounded-xl py-4 text-lg flex items-center gap-3 hover:border-blue-500 hover:text-blue-600"
                      >
                        <User size={22} />
                        Profile
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      className="w-full justify-center rounded-xl py-4 text-lg text-red-600 hover:bg-red-50 flex items-center gap-3"
                      onClick={handleLogout}
                    >
                      <LogOut size={22} />
                      Logout
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;