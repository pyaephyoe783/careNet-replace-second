"use client";
import { authStore } from "@/app/store/auth-result.store";
import AboutUsPage from "../../../components/AboutUs/page";
import HeroSection from "../../../components/HeroSection/HeroSection";
import Navigation from "../../../components/Navigation/Navigation";
import CampaignList from "./campaign/CampaignList"
import DashboardPage from "./dashboard/DashboardPage";

// import CategorySelector from "@/components/Campaign/CategorySelector";

export default function Home() {
  return (
    <div>
      <DashboardPage />
      {/* <HeroSection /> */}
       <CampaignList />
     
      
    </div>
  );
}
