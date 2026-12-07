"use client";

import ProductGrid from "@/components/product/ProductGrid";
import HeroSection from "@/components/ui/HeroSection";
import TrackOrder from "@/components/trackOrder/trackOrder";
import FAQSection from "@/components/ui/FaqSection";
import { trackOrderFAQs } from "@/utils/constants";
import { getProductTypeCatalog } from "@/lib/productTypeCatalog";

export default function TrackOrderPageClient() {
  const groceryCatalog = getProductTypeCatalog("CROSSLIFE");
  const electronicsCatalog = getProductTypeCatalog("CROSSLINE");
  return (
    <main>
      <HeroSection
        image="/assets/heroes/hero-crosslife.webp"
        fallbackImage="/assets/heroes/hero-crosslife.webp"
        alt="Track your Kaka Dikro order"
      />
      <TrackOrder />
      <h1 className="text-xl sm:text-3xl font-semibold text-center text-[#003d4d] mt-10 mb-6">
        While You Wait, Discover Our Bestsellers
      </h1>
      <p className="text-lg text-gray-900 text-center mb-6">
        Fresh, authentic masalas crafted with love from Gujarat
      </p>
      <ProductGrid
        badge="Cross Life — Foods & Spices"
        title={groceryCatalog.listingTitle}
        description={groceryCatalog.listingDescription}
        fixedProductType="CROSSLIFE"
        limit={8}
        carousel
        showViewAllButton
        viewAllHref="/products?type=CROSSLIFE"
      />
      <ProductGrid
        badge="Cross Line — Agri Equipment"
        title={electronicsCatalog.listingTitle}
        description={electronicsCatalog.listingDescription}
        fixedProductType="CROSSLINE"
        limit={8}
        carousel
        showViewAllButton
        viewAllHref="/products?type=CROSSLINE"
      />
      <FAQSection
        badge="Order Help"
        title="Order Tracking FAQs"
        description="Quick answers while you wait for your delivery."
        faqs={trackOrderFAQs}
      />
    </main>
  );
}
