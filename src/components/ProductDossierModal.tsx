"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ShieldCheck, MessageCircle, Calendar, Heart, Share2, Sparkles, Check } from "lucide-react";
import { Product } from "@/data/products";

interface ProductDossierModalProps {
  product: Product | null;
  onClose: () => void;
  onBookViewing: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export default function ProductDossierModal({
  product,
  onClose,
  onBookViewing,
  isWishlisted,
  onToggleWishlist,
}: ProductDossierModalProps) {
  const [selectedCustomMetal, setSelectedCustomMetal] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [product]);

  if (!product) return null;

  const currentMetal = selectedCustomMetal ?? product.metal;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Sneha Parekh! I am enquiring about "${product.title}" (${product.materialCategory} - ${product.subcategory}, ${currentMetal}) from The Jewel Opera archive. Could you please share the price dossier and viewing availability?`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#063F52]/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/30 overflow-hidden z-10 my-auto animate-in fade-in zoom-in-95 duration-300">
        
        {/* Top Header Bar */}
        <div className="bg-[#063F52] text-white px-6 py-4 flex items-center justify-between border-b border-[rgba(212,175,55,0.25)]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#E5C158]" />
            <span className="font-sans text-[11px] tracking-[0.25em] uppercase font-bold text-[#E5C158]">
              Haute Joaillerie Technical Dossier
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              title="Share piece"
            >
              {copiedLink ? <Check className="w-4 h-4 text-[#E5C158]" /> : <Share2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => onToggleWishlist(product)}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              title="Save to Wishlist"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? "fill-[#D4AF37] text-[#D4AF37]" : ""}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: 2 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[80vh] overflow-y-auto">
          
          {/* Left Column: Image Showcase */}
          <div className="md:col-span-6 relative aspect-square md:aspect-auto bg-[#FDFBF7] flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-[#E5E9EB]">
            <div className="relative w-full h-full min-h-[300px] md:min-h-[460px] rounded-2xl overflow-hidden shadow-inner border border-[#E5E9EB]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />

              {/* Tag Pill */}
              {product.tag && (
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-[#063F52]/90 backdrop-blur-md border border-[#D4AF37]/50 rounded-full">
                  <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-[#E5C158]">
                    {product.tag}
                  </span>
                </div>
              )}

              {/* Certification Badge */}
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1 bg-white/95 backdrop-blur-md rounded-full border border-[#E5E9EB] shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="font-sans text-[10px] font-bold tracking-wider uppercase text-[#063F52]">
                  {product.certification}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Gemological Dossier & Customization */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white text-left">
            <div>
              {/* Category Breadcrumbs */}
              <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase font-bold text-[#D4AF37] mb-1">
                <span>{product.materialCategory}</span>
                <span>·</span>
                <span>{product.subcategory}</span>
              </div>

              {/* Title */}
              <h2 className="font-serif text-2xl sm:text-3xl text-[#063F52] font-normal leading-tight mb-2">
                {product.title}
              </h2>

              {/* Price Indicator */}
              <div className="flex items-baseline gap-2 mb-4">
                <span className="font-sans text-sm font-bold tracking-wider uppercase text-[#0F6075]">
                  {product.priceDisplay}
                </span>
                <span className="text-[11px] font-sans text-[#8E8E98]">
                  (Bespoke quotation based on carat &amp; metal alloy)
                </span>
              </div>

              {/* Description */}
              <p className="font-sans text-xs text-[#5A5A62] leading-relaxed mb-6 pb-4 border-b border-[#E5E9EB]">
                {product.description}
              </p>

              {/* Gemological Specs Grid */}
              <div className="space-y-3 mb-6 bg-[#FDFBF7] p-4 rounded-xl border border-[#E5E9EB]">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-sans text-[10.5px] uppercase tracking-wider text-[#8E8E98]">
                    Precious Metal
                  </span>
                  <span className="font-medium text-[#063F52]">{currentMetal}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="font-sans text-[10.5px] uppercase tracking-wider text-[#8E8E98]">
                    Stones &amp; Cuts
                  </span>
                  <span className="font-medium text-[#063F52] text-right truncate max-w-[65%]">
                    {product.stone}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="font-sans text-[10.5px] uppercase tracking-wider text-[#8E8E98]">
                    Certification Standard
                  </span>
                  <span className="font-medium text-[#0F6075]">{product.certification}</span>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <span className="font-sans text-[10.5px] uppercase tracking-wider text-[#8E8E98]">
                    Atelier Origin
                  </span>
                  <span className="font-medium text-[#063F52]">Nagpur Studio (Sneha Parekh, GIA)</span>
                </div>
              </div>

              {/* Bespoke Alloy Customization Choice */}
              <div className="mb-6">
                <label className="block font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-[#063F52] mb-2">
                  Select Custom Metallurgy:
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                  {["18KT White Gold", "18KT Rose Gold", "18KT Yellow Gold", "950 Platinum"].map((metal) => (
                    <button
                      key={metal}
                      type="button"
                      onClick={() => setSelectedCustomMetal(metal)}
                      className={`py-2 px-3 rounded-lg border text-left transition-colors cursor-pointer text-[11px] ${
                        currentMetal.includes(metal.split(" ")[1] || "")
                          ? "border-[#063F52] bg-[#063F52] text-[#E5C158] font-semibold"
                          : "border-[#E5E9EB] text-[#5A5A62] hover:border-[#D4AF37]"
                      }`}
                    >
                      {metal}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Direct CTAs */}
            <div className="space-y-2.5 pt-4 border-t border-[#E5E9EB]">
              <a
                href={`https://wa.me/919823000000?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-atelier btn-atelier-teal py-3 text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#E5C158]" />
                <span>Enquire Price Dossier via WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  onClose();
                  onBookViewing(product);
                }}
                className="w-full btn-atelier btn-atelier-gold py-2.5 text-xs flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#063F52]" />
                <span>Schedule Private Atelier Viewing</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
