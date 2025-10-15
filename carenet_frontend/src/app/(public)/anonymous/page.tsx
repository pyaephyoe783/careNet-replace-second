"use client";
import { authStore } from "@/app/store/auth-result.store";
import AboutUsPage from "../../../components/AboutUs/page";
import HeroSection from "../../../components/HeroSection/HeroSection";
import Navigation from "../../../components/Navigation/page";
import DashboardPage from "@/app/(private)/member/dashboard/DashboardPage";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutUsPage />
    </div>
  );
}
