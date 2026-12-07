"use client";

import { useEffect, useState } from "react";

import {
  getActiveHeroBannerImage,
  getHeroBannerFallback,
  type HeroBannerPlacement,
} from "@/redux/api/heroBannerApi";
import { preloadImage } from "@/lib/preloadImage";

export type HeroBannerImageState = {
  /** Ready banner URL, or null while loading a remote catalog banner. */
  image: string | null;
  fallbackImage: string;
  isLoading: boolean;
};

const needsRemoteBanner = (
  placement: HeroBannerPlacement | null | undefined
) => placement === "CROSSLIFE" || placement === "CROSSLINE";

export function useHeroBannerImage(
  placement: HeroBannerPlacement | null | undefined,
  fallback?: string
): HeroBannerImageState {
  const resolvedFallback =
    fallback || getHeroBannerFallback(placement || "HOME");
  const [image, setImage] = useState<string | null>(() =>
    needsRemoteBanner(placement) ? null : resolvedFallback
  );
  const [loadedFor, setLoadedFor] = useState<string | null>(() =>
    needsRemoteBanner(placement) ? null : placement || "HOME"
  );

  useEffect(() => {
    const nextFallback = fallback || getHeroBannerFallback(placement || "HOME");
    const placementKey = placement || "HOME";

    // Generic /products (no type) or HOME — local static only, no API swap.
    if (!needsRemoteBanner(placement)) {
      setImage(nextFallback);
      setLoadedFor(placementKey);
      return;
    }

    let cancelled = false;
    setImage(null);
    setLoadedFor(null);

    const load = async () => {
      try {
        const url = await getActiveHeroBannerImage(placement, nextFallback);
        if (cancelled) {
          return;
        }

        if (!url || url === nextFallback) {
          setImage(nextFallback);
          setLoadedFor(placementKey);
          return;
        }

        const readyUrl = await preloadImage(url);
        if (!cancelled) {
          setImage(readyUrl);
          setLoadedFor(placementKey);
        }
      } catch {
        if (!cancelled) {
          setImage(nextFallback);
          setLoadedFor(placementKey);
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [placement, fallback]);

  const placementKey = placement || "HOME";
  const isLoading =
    needsRemoteBanner(placement) && loadedFor !== placementKey;

  return {
    image: isLoading ? null : image,
    fallbackImage: resolvedFallback,
    isLoading,
  };
}
