"use client";

import { useState, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DiamondCutsShowcase from "@/components/DiamondCutsShowcase";
import CategoryGrid from "@/components/CategoryGrid";
import MediaAndCraft from "@/components/MediaAndCraft";
import Footer from "@/components/Footer";
import ProductDossierModal from "@/components/ProductDossierModal";
import AtelierBooking from "@/components/AtelierBooking";
import AtelierBackgroundTexture from "@/components/AtelierBackgroundTexture";
import { JewelryItem } from "@/lib/data";

export default function HomePage() {
  const [selectedDossierItem, setSelectedDossierItem] = useState<JewelryItem | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingCategory, setBookingCategory] = useState<string | undefined>(undefined);

  const handleOpenBooking = useCallback((category?: string) => {
    setBookingCategory(category);
    setBookingModalOpen(true);
  }, []);

  const handleSelectCutForInquiry = useCallback((cutName: string) => {
    setBookingCategory(`White Series™ ${cutName}`);
    setBookingModalOpen(true);
  }, []);

  const handleViewDetails = useCallback((item: JewelryItem) => {
    setSelectedDossierItem(item);
  }, []);

  const handleEnquireItem = useCallback((item: JewelryItem) => {
    setBookingCategory(`${item.name} (${item.code})`);
    setBookingModalOpen(true);
  }, []);

  const handleExploreCuts = useCallback(() => {
    const el = document.getElementById("cuts");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleExplorePortfolio = useCallback(() => {
    const el = document.getElementById("portfolio");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <main className="relative min-h-screen text-[#111111] flex flex-col font-sans selection:bg-[#E8E2D8] selection:text-[#111111]">
      
      {/* Universal Luxury Light Background Texture & Diamond Watermarks */}
      <AtelierBackgroundTexture />

      <div className="relative z-10 flex flex-col flex-1">
        {/* 1. Haute Joaillerie Header (Logo + Brand Name with Subtle Jewelry Backdrop) */}
        <Navbar />

        {/* 2. Hero Section: Split Solitaire & Engagement Showcase */}
        <Hero
          onOpenBooking={() => handleOpenBooking("Engagement Solitaire")}
          onExploreCuts={handleExploreCuts}
          onExplorePortfolio={handleExplorePortfolio}
        />

        {/* 3. Diamond Cuts Collection: White Series™ */}
        <DiamondCutsShowcase onSelectCutForInquiry={handleSelectCutForInquiry} />

        {/* 4. Atelier Product Portfolio & Technical Dossiers */}
        <CategoryGrid
          onViewDetails={handleViewDetails}
          onEnquire={handleEnquireItem}
        />

        {/* 5. Media & Editorial Showcase */}
        <MediaAndCraft
          onOpenBooking={() => handleOpenBooking("Bespoke Atelier Commission")}
          onExploreCuts={handleExploreCuts}
        />

        {/* 6. Fine Jewelry Luxury Footer */}
        <Footer onOpenBooking={() => handleOpenBooking()} />
      </div>

      {/* Full-Screen Haute Joaillerie Dossier Modal */}
      <ProductDossierModal
        item={selectedDossierItem}
        onClose={() => setSelectedDossierItem(null)}
        onBookViewing={(item) => handleEnquireItem(item)}
      />

      {/* Private Appointment / Consultation Modal */}
      <AtelierBooking
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedCategory={bookingCategory}
      />

    </main>
  );
}
