"use client";
import React from 'react';
import { Users, DollarSign, CheckCircle } from 'lucide-react';

// Mock Data for statistics
const statsData = [
    { 
        icon: Users, 
        value: "35K+", 
        label: "Supporters", // Updated to English
        // Silver color theme
        color: "text-gray-300" 
    },
    { 
        icon: DollarSign, 
        value: "$5.2M", 
        label: "Total Funds Raised", // Updated to English
        // Metallic Silver color
        color: "text-gray-200" 
    },
    { 
        icon: CheckCircle, 
        value: "450+", 
        label: "Projects Completed", // Updated to English
        // Bright white color
        color: "text-white" 
    },
];

// HeroStats Component
const HeroStatus = () => {
    return (
        <div className="mt-12 w-full">
            <div className="
                grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-3xl 
                // Dark translucent background for contrast against B&W slider
                backdrop-blur-xl bg-gray-900/40 border border-white/20 
                shadow-2xl max-w-4xl mx-auto
            ">
                {statsData.map((stat, index) => (
                    <div 
                        key={index} 
                        className="flex flex-col items-center justify-center p-3 text-center"
                    >
                        <stat.icon size={36} className={`${stat.color} mb-2 drop-shadow-md`} />
                        <p className="text-3xl font-extrabold text-white leading-none drop-shadow-lg">
                            {stat.value}
                        </p>
                        <p className="text-sm font-medium text-gray-300 mt-1">
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HeroStatus;
