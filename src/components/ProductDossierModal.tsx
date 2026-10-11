"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldCheck,
  MessageCircle,
  Calendar,
} from "lucide-react";
import { JewelryItem } from "@/lib/data";

interface ProductDossierModalProps {
  item: JewelryItem | null;
  onClose: () => void;
  onBookViewing: (item: JewelryItem) => void;
}

export default function ProductDossierModal({
  item,
  onClose,
  onBookViewing,
}: ProductDossierModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!item) return null;

  const currentImage = item.gallery[activeImageIndex] || item.image;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-5xl bg-white border border-[#EAE8E3] rounded-3xl shadow-2xl z-10 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#EAE8E3] bg-[#FAFAF8]">
            <div className="flex items-center gap-3">
              <span className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[#8E8E98]">
                ATELIER DOSSIER
              </span>
              <span className="text-neutral-300">|</span>
              <span className="font-sans text-xs tracking-widest text-[#111111] font-medium">
                {item.code}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-[#5A5A62] hover:text-[#111111] hover:bg-[#EAE8E3]/50 rounded-full transition-colors cursor-pointer"
              aria-label="Close dossier"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body: Two-Column Atelier Spec Sheet */}
          <div className="overflow-y-auto p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left: Imagery & Gallery */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative aspect-square w-full bg-[#FAFAF8] border border-[#EAE8E3] rounded-2xl overflow-hidden flex items-center justify-center p-8 mb-4">
                <Image
                  src={currentImage}
                  alt={item.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-contain p-4"
                />
                
                {/* Certification Seal */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3.5 py-1.5 bg-white/95 border border-[#EAE8E3] rounded-full shadow-xs backdrop-blur-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C2A676]" />
                  <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-semibold text-[#111111]">
                    {item.certification}
                  </span>
                </div>
              </div>

              {/* Gallery Thumbnails */}
              {item.gallery.length > 1 && (
                <div className="flex items-center gap-3 w-full">
                  {item.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-20 border rounded-xl bg-[#FAFAF8] p-2 cursor-pointer transition-all overflow-hidden ${
                        activeImageIndex === idx
                          ? "border-[#111111] shadow-xs ring-1 ring-[#111111]"
                          : "border-[#EAE8E3] hover:border-[#C2A676]"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${item.name} angle ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-contain p-1"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Atelier Hallmark Guarantee */}
              <div className="mt-6 w-full p-4 bg-[#FAFAF8] border border-[#EAE8E3] text-center">
                <p className="font-sans text-[11px] text-[#5A5A62] tracking-wider uppercase">
                  {item.hallmark} · Certified Natural Untreated Stones
                </p>
              </div>
            </div>

            {/* Right: Technical Specifications Sheet */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <span className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase text-[#C2A676] block mb-1">
                  Haute Joaillerie Creation
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#111111] font-light uppercase tracking-wide mb-2 leading-tight">
                  {item.name}
                </h2>
                <p className="font-sans text-xs text-[#5A5A62] mb-6">
                  {item.subtitle}
                </p>

                {/* Craftsmanship Note */}
                <div className="p-4 bg-[#FAFAF8] border-l-2 border-[#C2A676] rounded-r-xl mb-6">
                  <p className="font-sans text-xs text-[#5A5A62] leading-relaxed italic">
                    &ldquo;{item.craftsmanship}&rdquo;
                  </p>
                  <span className="block font-sans text-[9px] uppercase tracking-widest text-[#8E8E98] mt-2">
                    — Sneha Parekh, Creative Director
                  </span>
                </div>

                {/* 4Cs Master Table */}
                <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111111] mb-3">
                  Diamond & Gemological Specifications
                </h3>

                <div className="border-t border-[#EAE8E3] text-xs font-sans divide-y divide-[#F0EFEA] mb-6">
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Center Carat Weight
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.caratCenter}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Total Carat Weight (TW)
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.caratTotal}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Color Grading
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.color}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Clarity Grading
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.clarity}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Cut & Facet Symmetry
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.cutGrade}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Precious Metal & Weight
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.metal} ({item.metalWeight})
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Measurements
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.dimensions}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Polish & Symmetry
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.polish} / {item.symmetry}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#8E8E98] uppercase tracking-wider text-[10px]">
                      Fluorescence
                    </span>
                    <span className="font-medium text-[#111111]">
                      {item.fluorescence}
                    </span>
                  </div>
                </div>

              </div>

              {/* Bespoke Acquisition Actions */}
              <div className="pt-4 border-t border-[#EAE8E3] flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onBookViewing(item);
                  }}
                  className="btn-editorial btn-editorial-dark flex-1 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Request Private Viewing</span>
                </button>
                <a
                  href={`https://wa.me/919876543210?text=Hello%20The%20Jewel%20Opera,%20I%20am%20inquiring%20about%20the%20${encodeURIComponent(
                    item.name
                  )}%20(Ref:%20${item.code})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial btn-editorial-outline flex-1 cursor-pointer text-center"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
