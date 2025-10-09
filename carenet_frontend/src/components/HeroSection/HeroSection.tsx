"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import HeroStatus from "./HeroStatus";
import HeroContent from "./HeroContent";

const slides = [
  { 
    src: "/images/herosec/1.jpg", 
    alt: "Volunteers teaching children in a rural area.", 
    caption: "Delivering clean water solutions to remote villages.",
  },
  { 
    src: "/images/herosec/2.jpg", 
    alt: "People donating to help war victims and refugees in need.", 
    caption: "This donation initiative aims to assist war-affected civilians by providing essential supplies, healthcare, and safe shelter. Every small donation can bring hope to those suffering from the impacts of war."
  },
  { 
    src: "/images/herosec/3.jpg", 
    alt: "Medical volunteers attending to a patient.", 
    caption: "Providing essential healthcare services in disaster zones.",
  },
  { 
    src: "/images/herosec/4.jpg", 
    alt: "Medical volunteers attending to a patient.", 
    caption: "Providing essential healthcare services in disaster zones.",
  },
   { 
    src: "/images/herosec/5.jpg", 
    alt: "Medical volunteers attending to a patient.", 
    caption: "Providing essential healthcare services in disaster zones.",
  },
   { 
    src: "/images/herosec/6.jpg", 
    alt: "Medical volunteers attending to a patient.", 
    caption: "Providing essential healthcare services in disaster zones.",
  },
   { 
    src: "/images/herosec/7.jpg", 
    alt: "Medical volunteers attending to a patient.", 
    caption: "Providing essential healthcare services in disaster zones.",
  },
   { 
    src: "/images/herosec/8.jpg", 
    alt: "Medical volunteers attending to a patient.", 
    caption: "Providing essential healthcare services in disaster zones.",
  },
  { 
    src: "/images/herosec/9.jpg", 
    alt: "Medical volunteers attending to a patient.", 
    caption: "Providing essential healthcare services in disaster zones.",
  },
  { 
    src: "/images/herosec/10.jpg", 
    alt: "Medical volunteers attending to a patient.", 
    caption: "Providing essential healthcare services in disaster zones.",
  }
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[85vh] min-h-[600px] w-full flex items-center justify-center text-white overflow-hidden">
      {/* 🔹 Background Image Slideshow */}
      <div className="absolute inset-0 w-full h-full">
        {slides.map((slide, index) => (
          <Image
            key={index}
            src={slide.src}
            alt={slide.alt}
            fill
            className={`object-cover transition-opacity duration-1000 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            } grayscale contrast-125`}
            priority={index === 0}
          />
        ))}

        {/* 🔹 Emotional Overlay (dark + soft white mix) */}
        <div
          className="absolute inset-0 
            bg-gradient-to-t
            from-black/80 
            via-black/50 
            to-white/10
            mix-blend-multiply
            transition-all duration-700"
        ></div>
      </div>

      {/* 🔹 Foreground Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center px-4">
        <HeroContent />
        <HeroStatus />

      </div>
    </section>
  );
};

export default HeroSection;