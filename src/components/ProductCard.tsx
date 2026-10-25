"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Eye, Heart, MessageCircle } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onEnquire: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export default function ProductCard({
  product,
  onViewDetails,
  onEnquire,
  isWishlisted,
  onToggleWishlist,
}: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="atelier-card group flex flex-col justify-between overflow-hidden text-left bg-white border border-[#E5E9EB]"
    >
      {/* Top Image (Full Frame) with Quick Action Overlays */}
      <div className="relative aspect-[4/5] sm:aspect-square w-full overflow-hidden bg-[#FDFBF7] border-b border-[#E5E9EB]">
        
        {/* Certification Micro-Pill */}
        <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5 px-3 py-1 bg-white/95 backdrop-blur-md border border-[#E5E9EB] rounded-full shadow-xs">
          <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
          <span className="font-sans text-[9px] font-bold tracking-[0.2em] uppercase text-[#063F52]">
            {product.certification.split(" ")[0]}
          </span>
        </div>

        {/* Tag / Category Badge if present */}
        {product.tag && (
          <div className="absolute top-3.5 right-12 z-20 px-2.5 py-1 bg-[#063F52]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-full shadow-xs">
            <span className="font-sans text-[8.5px] font-semibold tracking-widest uppercase text-[#E5C158]">
              {product.tag}
            </span>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-3.5 right-3.5 z-20 p-2 rounded-full bg-white/90 hover:bg-white text-[#063F52] hover:text-[#D4AF37] shadow-xs transition-colors cursor-pointer"
          title={isWishlisted ? "Remove from Private Viewing" : "Save for Private Viewing"}
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-[#D4AF37] text-[#D4AF37]" : ""}`} />
        </button>

        {/* Product Image */}
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
        />

        {/* Bottom Photo Gradient Overlay with Title Preview */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#063F52]/95 via-[#063F52]/50 to-transparent p-4 pt-12 text-white z-10 flex flex-col justify-end">
          <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-[#E5C158] font-medium mb-1">
            <span>{product.materialCategory}</span>
            <span>{product.subcategory}</span>
          </div>
          <h3
            onClick={() => onViewDetails(product)}
            className="font-serif text-lg text-white font-normal leading-snug tracking-wide group-hover:text-[#E5C158] transition-colors cursor-pointer line-clamp-1"
          >
            {product.title}
          </h3>
        </div>

        {/* Hover Quick Inspect Overlay */}
        <div
          onClick={() => onViewDetails(product)}
          className="absolute inset-0 bg-[#063F52]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer backdrop-blur-xs z-20"
        >
          <span className="btn-atelier btn-atelier-gold shadow-md text-[10px] py-2 px-4">
            <Eye className="w-3.5 h-3.5" />
            Inspect Dossier
          </span>
        </div>
      </div>

      {/* Card Content & Detailed Specifications */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-white">
        
        {/* Technical Specs Rows */}
        <div className="space-y-2 text-xs font-sans mb-4">
          <div className="flex items-center justify-between text-[#5A5A62]">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#8E8E98]">
              Precious Metal
            </span>
            <span className="font-medium text-[#063F52] text-right truncate max-w-[60%]">
              {product.metal}
            </span>
          </div>

          <div className="flex items-center justify-between text-[#5A5A62]">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#8E8E98]">
              Center Stone
            </span>
            <span className="font-medium text-[#063F52] text-right truncate max-w-[60%]">
              {product.stone}
            </span>
          </div>

          <div className="flex items-center justify-between text-[#5A5A62]">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#8E8E98]">
              Price
            </span>
            <span className="font-semibold text-[#0F6075]">
              {product.priceDisplay}
            </span>
          </div>
        </div>

        {/* Action Buttons: View Dossier & Enquire on WhatsApp */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E5E9EB]">
          <button
            onClick={() => onViewDetails(product)}
            className="btn-atelier btn-atelier-outline text-[10px] py-2.5 px-2 cursor-pointer w-full text-center hover:bg-[#063F52] hover:text-white"
          >
            <span>Dossier</span>
          </button>
          
          <button
            onClick={() => onEnquire(product)}
            className="btn-atelier btn-atelier-teal text-[10px] py-2.5 px-2 cursor-pointer w-full text-center flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-3 h-3 text-[#E5C158]" />
            <span>Enquire</span>
          </button>
        </div>

      </div>
    </motion.div>
  );
}
