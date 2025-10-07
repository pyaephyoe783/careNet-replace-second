"use client";

import React, { useState } from "react";
import Link from "next/link";

import { Heart, User, Home, Users, BarChart3, Menu, X, LogOut, PlusCircle, ChevronDown } from "lucide-react";
import { Button } from "../../../client/ui/button";
import { authStore } from "@/app/store/auth-result.store";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Zustand state
  const { auth, clearAuth } = authStore();
  const isAuthenticated = !!auth;

  // Desktop & mobile links
  const visitorLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/campaigns", label: "Campaigns", icon: Heart },
    { href: "/AboutUs", label: "About Us", icon: Users },
  ];

  const userLinks = [
    { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
    { href: "/donations", label: "My Donations", icon: Heart },
    { href: "/about", label: "About Us", icon: Users },
  ];

  const linksToShow = isAuthenticated ? userLinks : visitorLinks;

  const handleLogout = () => {
    clearAuth();
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const handleLinkClick = () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Height increased from h-16 to h-20 */}
        <div className="flex justify-between items-center h-20">
          {/* Logo - Increased size */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-sm opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <Heart
                size={48} 
                className="relative bg-gradient-to-r from-blue-500 to-purple-600 text-white p-2 rounded-full stroke-2 transform group-hover:scale-105 transition-transform"
              />
            </div>
            {/* Increased text size from text-2xl to text-3xl */}
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              CareNet
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {/* Navigation Links - Increased font size */}
            <div className="flex gap-8"> {/* Increased gap from 6 to 8 */}
              {linksToShow.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-2 font-medium text-gray-600 hover:text-blue-600 transition-colors duration-200 group text-lg"
                  >
                    <Icon size={20} className="group-hover:scale-110 transition-transform" /> {/* Increased from 18 to 20 */}
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* Action Buttons - Increased size */}
            <div className="flex items-center gap-4"> {/* Increased gap from 3 to 4 */}
              {!isAuthenticated ? (
                <>
                  <Link href="/login">
                    <Button variant="outline" className="rounded-full px-7 py-2 text-lg border-gray-300 hover:border-blue-500 transition-colors"> {/* Increased padding and text size */}
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button variant="gradient" className="rounded-full px-7 py-2 text-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"> {/* Increased padding and text size */}
                      Sign Up
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/campaigns/create">
                    <Button variant="gradient" className="rounded-full px-7 py-2 text-lg bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 flex items-center gap-3"> {/* Increased padding, text size and gap */}
                      <PlusCircle size={20} /> {/* Increased from 18 to 20 */}
                      Start Campaign
                    </Button>
                  </Link>

                  {/* Profile Dropdown - Increased size */}
                  <div className="relative">
                    <Button
                      variant="ghost"
                      className="flex items-center gap-3 rounded-full px-4 py-2 hover:bg-gray-50 text-lg" 
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center"> {/* Increased from 8x8 to 10x10 */}
                        <User size={20} className="text-white" /> {/* Increased from 16 to 20 */}
                      </div>
                      <ChevronDown size={20} className={`transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} /> {/* Increased from 16 to 20 */}
                    </Button>

                    {isProfileOpen && (
                      <div className="absolute right-0 top-14 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-3 text-lg"> {/* Increased size and padding */}
                        <Link
                          href="/profile"
                          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <User size={20} /> {/* Increased from 18 to 20 */}
                          Profile
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 w-full text-left transition-colors"
                        >
                          <LogOut size={20} /> {/* Increased from 18 to 20 */}
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Button - Increased size */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              className="p-3 rounded-lg hover:bg-gray-50 transition-colors" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />} {/* Increased from 24 to 28 */}
            </Button>
          </div>
        </div>

        {/* Mobile Menu - Increased sizes */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-lg">
            <div className="container mx-auto px-4 py-5"> {/* Increased padding */}
              {/* Navigation Links - Increased sizes */}
              <div className="space-y-3 mb-5"> {/* Increased spacing */}
                {linksToShow.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={handleLinkClick}
                      className="flex items-center gap-4 px-4 py-4 rounded-xl text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 font-medium text-lg"
                    >
                      <Icon size={24} /> {/* Increased from 20 to 24 */}
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              {/* Action Buttons - Increased sizes */}
              <div className="space-y-4 pt-5 border-t border-gray-100"> {/* Increased spacing */}
                {!isAuthenticated ? (
                  <>
                    <Link href="/login" onClick={handleLinkClick}>
                      <Button variant="outline" className="w-full justify-center rounded-xl py-4 text-lg"> {/* Increased padding and text size */}
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register" onClick={handleLinkClick}>
                      <Button variant="gradient" className="w-full justify-center rounded-xl py-4 text-lg bg-gradient-to-r from-blue-500 to-purple-600"> {/* Increased padding and text size */}
                        Sign Up
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/campaigns/create" onClick={handleLinkClick}>
                      <Button variant="gradient" className="w-full justify-center rounded-xl py-4 text-lg bg-gradient-to-r from-green-500 to-blue-500 flex items-center gap-3"> {/* Increased padding, text size and gap */}
                        <PlusCircle size={22} /> {/* Increased from 18 to 22 */}
                        Start Campaign
                      </Button>
                    </Link>
                    <Link href="/profile" onClick={handleLinkClick}>
                      <Button variant="outline" className="w-full justify-center rounded-xl py-4 text-lg flex items-center gap-3"> {/* Increased padding, text size and gap */}
                        <User size={22} /> {/* Increased from 18 to 22 */}
                        Profile
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      className="w-full justify-center rounded-xl py-4 text-lg text-red-600 hover:bg-red-50 flex items-center gap-3" 
                      onClick={handleLogout}
                    >
                      <LogOut size={22} /> {/* Increased from 18 to 22 */}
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