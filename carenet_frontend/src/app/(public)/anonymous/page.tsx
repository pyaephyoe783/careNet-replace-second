'use client';
import { authStore } from "@/app/store/auth-result.store";
import AboutUsPage from "./AboutUs/page";
import HeroSection from "./HeroSection/HeroSection";
import Navigation from "./Navigation/Navigation";

 

// import CategorySelector from "@/components/Campaign/CategorySelector";

export default function Home() {


   
    
     return (
        <div>
       <HeroSection />     
      <AboutUsPage />
            
        </div>
    );
}
