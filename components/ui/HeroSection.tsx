"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface HeroHotspot {
  href: string;
  label: string;
  /** Percentage of banner width/height — matches painted CTAs on the artwork */
  left: string;
  top: string;
  width: string;
  height: string;
}

interface HeroProps {
  image?: string | null;
  alt?: string;
  fallbackImage?: string;
  /** When true, keep the aspect-ratio slot empty until the real banner is ready. */
  isLoading?: boolean;
  hotspots?: HeroHotspot[];
  /** Intrinsic aspect ratio of the banner artwork */
  aspectRatio?: string;
}

const DEFAULT_FALLBACK = "/assets/heroes/hero-crosslife.webp";
const DEFAULT_ASPECT = "1920 / 654";

export default function HeroSection({
  image,
  alt = "",
  fallbackImage = DEFAULT_FALLBACK,
  isLoading = false,
  hotspots,
  aspectRatio = DEFAULT_ASPECT,
}: HeroProps) {
  const preferred = image || (isLoading ? null : fallbackImage);
  const [src, setSrc] = useState<string | null>(preferred);

  useEffect(() => {
    setSrc(preferred);
  }, [preferred]);

  return (
    <section className="bg-page-texture relative w-full overflow-hidden">
      <div className="relative w-full bg-[#F0DCC4]/40" style={{ aspectRatio }}>
        {src ? (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            priority
            sizes="100vw"
            unoptimized
            className="pointer-events-none object-cover object-center"
            onError={() => {
              if (src !== fallbackImage) {
                setSrc(fallbackImage);
              }
            }}
          />
        ) : (
          <div
            className="absolute inset-0 animate-pulse bg-[#E8D4B8]/70"
            aria-hidden="true"
          />
        )}

        {hotspots && hotspots.length > 0 ? (
          <div className="pointer-events-none absolute inset-0 z-[1]">
            {hotspots.map((spot) => (
              <Link
                key={spot.href + spot.label}
                href={spot.href}
                aria-label={spot.label}
                title={spot.label}
                className="hero-stone-hotspot pointer-events-auto absolute outline-none"
                style={{
                  left: spot.left,
                  top: spot.top,
                  width: spot.width,
                  height: spot.height,
                }}
              >
                <span className="hero-stone-hotspot__shine" aria-hidden="true" />
                <span className="sr-only">{spot.label}</span>
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
