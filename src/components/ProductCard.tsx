"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Eye } from "lucide-react";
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
      {/* Top Image (Full Frame) with Description at Bottom of Photo */}
      <div className="relative aspect-[4/5] sm:aspect-square w-full overflow-hidden border-b border-[#F0EFEA] rounded-t-[1.25rem] bg-[#FAFAF8]">
        {/* Certificate Micro-Pill */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1 bg-white/95 border border-[#EAE8E3] rounded-full shadow-xs backdrop-blur-xs">
          <ShieldCheck className="w-3 h-3 text-[#C2A676]" />
          <span className="font-sans text-[9px] font-semibold tracking-[0.2em] uppercase text-[#111111]">
            {item.certification.split(" ")[0]} · {item.hallmark.split(" ")[1] || "BIS"}
          </span>
        </div>

        {/* Product Image: Full in the frame */}
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
        />

        {/* Description in the bottom of the photo */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 sm:p-5 pt-12 text-white z-10 flex flex-col justify-end">
          <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-[#E8D3B0] font-medium mb-1">
            <span>{item.code}</span>
            <span>{item.tags[0]}</span>
          </div>
          <h3
            onClick={() => onViewDetails(item)}
            className="font-serif text-lg sm:text-xl text-white font-normal leading-snug tracking-wide group-hover:text-[#E8D3B0] transition-colors cursor-pointer line-clamp-1"
          >
            {item.name}
          </h3>
          <p className="font-sans text-[11px] sm:text-xs text-white/90 line-clamp-2 mt-1 leading-relaxed">
            {item.subtitle}
          </p>
        </div>

        {/* Hover Quick Inspect Overlay */}
        <div
          onClick={() => onViewDetails(item)}
          className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer backdrop-blur-xs z-20"
        >
          <span className="btn-editorial btn-editorial-dark shadow-sm">
            <Eye className="w-3.5 h-3.5" />
            Inspect Dossier
          </span>
        </div>
      </div>

      {/* Product Content & Detailed Specifications */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between bg-white">
        {/* 3-Row Technical Specification Dossier */}
        <div className="space-y-2 text-xs font-sans mb-5">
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

        {/* Actions: View Details and Bespoke Enquiry (NO ADD TO CART / NO BUY) */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#F0EFEA]">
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
