"use client";

import HeroSection, { type HeroHotspot } from "@/components/ui/HeroSection";
import { HOME_HERO_FALLBACK_IMAGES } from "@/redux/api/heroBannerApi";

const FALLBACK_IMAGE = HOME_HERO_FALLBACK_IMAGES[0];

/**
 * Clickable areas aligned to the painted stone CTAs.
 * Percentages measured from the red-marked guide art in /assets/02.png
 * (same 2172×724 composition as the live home banner /assets/01.png).
 */
const HOME_STONE_HOTSPOTS: HeroHotspot[] = [
  {
    href: "/products?type=CROSSLINE",
    label: "Shop Crossline — Agri Equipment",
    left: "49.31%",
    top: "70.44%",
    width: "15.61%",
    height: "13.54%",
  },
  {
    href: "/products?type=CROSSLIFE",
    label: "Shop Crosslife — Foods & Spices",
    left: "68.23%",
    top: "69.2%",
    width: "15.19%",
    height: "14.92%",
  },
];

/**
 * Home hero: single banner only (no carousel / auto-rotate).
 * Uses local /assets/01.png so stone CTAs stay pixel-aligned with hotspots
 * measured from the marked guide /assets/02.png.
 */
export default function HeroCarousel() {
  return (
    <HeroSection
      image={FALLBACK_IMAGE}
      alt="Kaka Dikro — Crossline and Crosslife"
      fallbackImage={FALLBACK_IMAGE}
      hotspots={HOME_STONE_HOTSPOTS}
      aspectRatio="2172 / 724"
    />
  );
}
