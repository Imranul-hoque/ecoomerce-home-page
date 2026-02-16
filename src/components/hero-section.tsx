"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { categoryGridItems, getProductsByCategory, heroSlides } from "@/constants";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import ProductGridBlock from "./product-grid-block";

const HeroSection = () => {
  const [index, setIndex] = useState(0);
  
  const electronics = getProductsByCategory("electronics");
  const fasion = getProductsByCategory("fashion");
  const home = getProductsByCategory("home");
  const gaming = getProductsByCategory("gaming")


  const prev = () => {
    setIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const next = () => {
    setIndex((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <div className="w-full h-100 md:h-100 lg:h-110">
      <div className="relative w-full h-full">
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={heroSlides[index].image}
            alt="Hero Image"
            className="w-full h-full object-cover"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>

        <div className="absolute bottom-0 left-0 right-0 h-50 bg-linear-to-b from-transparent to-gray-400" />

        <div className="flex items-center justify-between absolute top-1/2 left-6 right-6 -translate-y-1/2">
          <button onClick={prev} className="size-10 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-xl border border-white/30">
            <ChevronLeft className="size-5 text-white" />
          </button>
          <button onClick={next} className="size-10 rounded-full flex items-center justify-center bg-white/20 backdrop-blur-xl border border-white/30">
            <ChevronRight className="size-5 text-white" />
          </button>
        </div>


        <div className="absolute bottom-20 left-6 right-6">
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {
              categoryGridItems.map((item, index) => (
                <Link key={index} href={item.link} className="relative p-4 rounded-sm hover:rounded-xl transition-all flex-col bg-white w-full h-auto flex items-center justify-center">
                  <div>{item.image}</div>
                  <p className="text-sm font-semibold whitespace-nowrap">
                    {item.title}
                  </p>
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-linear-to-b hover:from-transparent hover:to-gray-500 rounded-sm" />
                </Link>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
