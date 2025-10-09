'use client'

import React from 'react';
import { Button } from '@/app/client/ui/button';
import { Heart, BookOpen } from 'lucide-react';
import Link from 'next/link';

const HeroContent = () => {
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 max-w-4xl leading-tight">
        Together, We Can
        <span className="
            bg-gradient-to-r 
            from-yellow-400 via-yellow-300 to-amber-200 
            bg-clip-text 
            text-transparent 
            ml-2
        ">
          Change Lives
        </span>
      </h1>
      

      <p className="text-lg md:text-xl text-white/90 max-w-3xl mb-10 mt-4">
        Join millions of compassionate donors making a real difference in communities 
        worldwide. Every donation, no matter the size, creates ripples of positive change.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">

        <Button 
          variant="gradient" 
          size="lg"
          onClick={() => console.log("Navigate to /donate")} 
          className="shadow-xl"
        >
          <Heart size={20} className="mr-2 fill-white text-white" /> Start Donating
        </Button>

      <Link href="#commitment">
       <Button 
          variant="outline" 
          size="lg"
          onClick={() => console.log("Navigate to /about")}
          className="
            bg-white/10 text-white
            hover:bg-white/20 transition-colors backdrop-blur-sm hover:outline-0
          "
        >
          <BookOpen size={20} className="mr-2" /> Learn More
        </Button>
      
       </Link> 

       
      </div>

    </div>
  );
};

export default HeroContent;