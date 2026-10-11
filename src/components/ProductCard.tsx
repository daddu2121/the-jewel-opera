"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Eye, MessageCircle, ArrowRight } from "lucide-react";
import { JewelryItem } from "@/lib/data";

interface ProductCardProps {
  item: JewelryItem;
  onViewDetails: (item: JewelryItem) => void;
  onEnquire: (item: JewelryItem) => void;
}

export default function ProductCard({
  item,
  onViewDetails,
  onEnquire,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="museum-card group flex flex-col justify-between overflow-hidden text-left"
    >
      {/* Top Image & Certification Pill */}
      <div className="relative aspect-square w-full bg-[#FAFAF8] overflow-hidden flex items-center justify-center p-6 border-b border-[#F0EFEA] rounded-t-[1.25rem]">
        {/* Certificate Micro-Pill */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 bg-white/95 border border-[#EAE8E3] rounded-full shadow-xs backdrop-blur-xs">
          <ShieldCheck className="w-3 h-3 text-[#C2A676]" />
          <span className="font-sans text-[9px] font-semibold tracking-[0.2em] uppercase text-[#111111]">
            {item.certification.split(" ")[0]} · {item.hallmark.split(" ")[1] || "BIS"}
          </span>
        </div>

        {/* Product Image */}
        <div className="relative w-full h-full">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-contain p-4 group-hover:scale-106 transition-transform duration-700 ease-out"
          />
        </div>

        {/* Hover Quick Inspect Overlay */}
        <div
          onClick={() => onViewDetails(item)}
          className="absolute inset-0 bg-white/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer backdrop-blur-xs"
        >
          <span className="btn-editorial btn-editorial-dark shadow-sm">
            <Eye className="w-3.5 h-3.5" />
            Inspect Dossier
          </span>
        </div>
      </div>

      {/* Product Content & Detailed Specifications */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          {/* Atelier Code & Category */}
          <div className="flex items-center justify-between mb-2">
            <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-[#8E8E98]">
              {item.code}
            </span>
            <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#C2A676] font-semibold">
              {item.tags[0]}
            </span>
          </div>

          {/* Title & Subtitle */}
          <h3
            onClick={() => onViewDetails(item)}
            className="font-serif text-xl sm:text-2xl text-[#111111] font-normal leading-snug tracking-wide group-hover:text-[#C2A676] transition-colors cursor-pointer mb-1.5"
          >
            {item.name}
          </h3>
          <p className="font-sans text-xs text-[#5A5A62] mb-6 line-clamp-1">
            {item.subtitle}
          </p>

          {/* 3-Row Technical Specification Dossier */}
          <div className="border-t border-[#F0EFEA] pt-4 mb-6 space-y-2 text-xs font-sans">
            <div className="flex items-center justify-between text-[#5A5A62]">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#8E8E98]">
                Stone / Carat
              </span>
              <span className="font-medium text-[#111111]">
                {item.caratCenter} ({item.caratTotal})
              </span>
            </div>

            <div className="flex items-center justify-between text-[#5A5A62]">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#8E8E98]">
                Color & Clarity
              </span>
              <span className="font-medium text-[#111111]">
                {item.color.split(" ")[0]} · {item.clarity.split(" ")[0]}
              </span>
            </div>

            <div className="flex items-center justify-between text-[#5A5A62]">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#8E8E98]">
                Precious Metal
              </span>
              <span className="font-medium text-[#111111]">
                {item.metal.split(" ")[0]} {item.metal.split(" ")[1] || ""}
              </span>
            </div>
          </div>
        </div>

        {/* Actions: View Details and Bespoke Enquiry (NO ADD TO CART / NO BUY) */}
        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F0EFEA]">
          <button
            onClick={() => onViewDetails(item)}
            className="btn-editorial btn-editorial-outline text-[10px] py-2.5 px-2 cursor-pointer w-full text-center"
          >
            <span>Dossier</span>
          </button>
          <button
            onClick={() => onEnquire(item)}
            className="btn-editorial btn-editorial-dark text-[10px] py-2.5 px-2 cursor-pointer w-full text-center"
          >
            <span>Enquire</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
