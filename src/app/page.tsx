"use client";

import { useState, useCallback } from "react";
import { Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import DiamondCutsShowcase from "@/components/DiamondCutsShowcase";
import FounderHeritage from "@/components/FounderHeritage";
import MediaAndCraft from "@/components/MediaAndCraft";
import Footer from "@/components/Footer";
import ProductDossierModal from "@/components/ProductDossierModal";
import AtelierBooking from "@/components/AtelierBooking";
import WishlistDrawer from "@/components/WishlistDrawer";
import { Product } from "@/data/products";

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingCategory, setBookingCategory] = useState<string | undefined>(undefined);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Lazy initialize state from localStorage without setState-in-effect
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("tjo_wishlist");
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    }
    return [];
  });

  const handleToggleWishlist = useCallback((product: Product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      const next = exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      try {
        localStorage.setItem("tjo_wishlist", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleClearWishlist = useCallback(() => {
    setWishlistIds([]);
    try {
      localStorage.removeItem("tjo_wishlist");
    } catch {
      // ignore
    }
  }, []);

  const handleOpenBooking = useCallback((category?: string) => {
    setBookingCategory(category);
    setBookingModalOpen(true);
  }, []);

  const handleSelectCutForInquiry = useCallback((cutName: string) => {
    setBookingCategory(`Diamond Cut: ${cutName}`);
    setBookingModalOpen(true);
  }, []);

  const handleViewProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const handleEnquireProduct = useCallback((product: Product) => {
    const msg = encodeURIComponent(
      `Hello Sneha Parekh! I am enquiring about "${product.title}" (${product.metal}, ${product.stone}) from The Jewel Opera.`
    );
    window.open(`https://wa.me/919823000000?text=${msg}`, "_blank");
  }, []);

  const handleExploreCatalog = useCallback((cat?: string) => {
    if (cat) setActiveCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <main className="relative min-h-screen text-[#111111] flex flex-col font-sans selection:bg-[#D4AF37]/20 selection:text-[#063F52]">
      
      {/* 1. Haute Joaillerie Navigation Bar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        wishlistCount={wishlistIds.length}
        onOpenWishlist={() => setWishlistDrawerOpen(true)}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <div className="flex flex-col flex-1">
        {/* 2. Hero Section: Signature Lookbook Suite & 4 Pillars */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onExploreCatalog={handleExploreCatalog}
          onViewProduct={handleViewProduct}
        />

        {/* 3. Categorized Archive: All 23 Bespoke Pieces Across 5 Categories */}
        <CategoryGrid
          onViewDetails={handleViewProduct}
          onEnquire={handleEnquireProduct}
          selectedCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
        />

        {/* 4. GIA Diamond Cuts & Optical Geometries */}
        <DiamondCutsShowcase
          onSelectCutForInquiry={handleSelectCutForInquiry}
        />

        {/* 5. Founder & 4th-Generation Heritage: Sneha Parekh & Darshana Parekh */}
        <FounderHeritage
          onOpenBooking={handleOpenBooking}
        />

        {/* 6. Artisan Karigari & Nationwide Privé Exhibitions */}
        <MediaAndCraft
          onOpenBooking={handleOpenBooking}
          onExploreCuts={() => {
            const el = document.getElementById("cuts");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* 7. Fine Jewelry Luxury Footer */}
        <Footer
          onOpenBooking={handleOpenBooking}
          onSelectCategory={setActiveCategory}
        />
      </div>

      {/* Haute Joaillerie Technical Dossier Modal */}
      <ProductDossierModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBookViewing={(product) => handleOpenBooking(`${product.title} (${product.materialCategory})`)}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* Private Appointment / Consultation Modal */}
      <AtelierBooking
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedCategory={bookingCategory}
      />

      {/* Curated Private Viewing Wishlist Drawer */}
      <WishlistDrawer
        isOpen={wishlistDrawerOpen}
        onClose={() => setWishlistDrawerOpen(false)}
        wishlistIds={wishlistIds}
        onRemoveItem={(id) => {
          setWishlistIds((prev) => {
            const next = prev.filter((item) => item !== id);
            try {
              localStorage.setItem("tjo_wishlist", JSON.stringify(next));
            } catch {
              // ignore
            }
            return next;
          });
        }}
        onClearWishlist={handleClearWishlist}
        onViewProduct={handleViewProduct}
      />

      {/* Floating Private Viewing Wishlist Trigger when items are saved */}
      {wishlistIds.length > 0 && (
        <button
          onClick={() => setWishlistDrawerOpen(true)}
          className="fixed bottom-6 right-6 z-30 flex items-center gap-2.5 bg-[#063F52] text-[#FDFBF7] hover:bg-[#0F6075] px-5 py-3 rounded-full shadow-2xl border border-[rgba(212,175,55,0.4)] transition-all transform hover:scale-105 cursor-pointer animate-in fade-in slide-in-from-bottom-4 group"
          aria-label="View Saved Private Pieces"
        >
          <Heart className="w-4 h-4 text-[#E5C158] fill-current" />
          <span className="font-sans text-xs tracking-wider uppercase font-medium">
            Private Viewing ({wishlistIds.length})
          </span>
        </button>
      )}

    </main>
  );
}
