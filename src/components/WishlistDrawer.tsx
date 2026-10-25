"use client";

import Image from "next/image";
import { X, Trash2, MessageCircle, Heart } from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onRemoveItem: (id: string) => void;
  onClearWishlist: () => void;
  onViewProduct: (product: Product) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds,
  onRemoveItem,
  onClearWishlist,
  onViewProduct,
}: WishlistDrawerProps) {
  if (!isOpen) return null;

  const wishlistedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const itemsListString = wishlistedProducts
    .map((p, idx) => `${idx + 1}. ${p.title} (${p.metal}, ${p.stone})`)
    .join("\n");

  const whatsappMessage = encodeURIComponent(
    `Hello Sneha Parekh! I have curated the following pieces from The Jewel Opera archive for a private viewing:\n\n${itemsListString}\n\nCould you please share pricing and availability?`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#063F52]/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-[#D4AF37]/30">
          
          {/* Header */}
          <div className="p-6 bg-[#063F52] text-white flex items-center justify-between border-b border-[rgba(212,175,55,0.25)]">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 fill-[#E5C158] text-[#E5C158]" />
              <div>
                <h3 className="font-serif text-xl tracking-wide uppercase">
                  Private Viewing List
                </h3>
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#E5C158] block">
                  {wishlistedProducts.length} Saved {wishlistedProducts.length === 1 ? "Piece" : "Pieces"}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistedProducts.length > 0 ? (
              wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3.5 bg-[#FDFBF7] rounded-2xl border border-[#E5E9EB] hover:border-[#D4AF37] transition-all"
                >
                  {/* Thumbnail */}
                  <div
                    onClick={() => {
                      onClose();
                      onViewProduct(product);
                    }}
                    className="relative w-20 h-20 rounded-xl overflow-hidden bg-white shrink-0 cursor-pointer border border-[#E5E9EB]"
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between text-left">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest font-bold text-[#D4AF37] block">
                        {product.materialCategory}
                      </span>
                      <h4
                        onClick={() => {
                          onClose();
                          onViewProduct(product);
                        }}
                        className="font-serif text-base text-[#063F52] font-medium leading-snug truncate cursor-pointer hover:text-[#0F6075]"
                      >
                        {product.title}
                      </h4>
                      <p className="text-[10px] text-[#8E8E98] truncate mt-0.5">
                        {product.metal} · {product.certification}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#E5E9EB]/60">
                      <span className="text-[11px] font-bold text-[#0F6075]">
                        {product.priceDisplay}
                      </span>
                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="text-[#8E8E98] hover:text-red-500 transition-colors p-1 cursor-pointer"
                        title="Remove piece"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 space-y-3">
                <Heart className="w-12 h-12 text-[#E5E9EB] mx-auto stroke-1" />
                <h4 className="font-serif text-xl text-[#063F52]">
                  Your Viewing List is Empty
                </h4>
                <p className="font-sans text-xs text-[#5A5A62] max-w-xs mx-auto">
                  Click the heart icon on any jewel in the archive to curate your personal private viewing session.
                </p>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {wishlistedProducts.length > 0 && (
            <div className="p-6 bg-[#FDFBF7] border-t border-[#E5E9EB] space-y-3">
              <a
                href={`https://wa.me/919823000000?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-atelier btn-atelier-teal py-3 text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#E5C158]" />
                <span>Enquire Selected Pieces on WhatsApp</span>
              </a>

              <div className="flex items-center justify-between text-xs">
                <button
                  onClick={onClearWishlist}
                  className="text-xs text-[#8E8E98] hover:text-red-500 cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  onClick={onClose}
                  className="font-medium text-[#063F52] hover:text-[#D4AF37] cursor-pointer"
                >
                  Continue Browsing Archive →
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
