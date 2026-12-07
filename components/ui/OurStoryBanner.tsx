"use client";

import Image from "next/image";

export type StoryVariant = "general" | "CROSSLIFE" | "CROSSLINE";

interface OurStoryBannerProps {
  variant?: StoryVariant;
  className?: string;
}

const stories: Record<
  StoryVariant,
  { badge: string; title: string; paragraphs: string[] }
> = {
  general: {
    badge: "Our Roots",
    title: "Our Story",
    paragraphs: [
      "Every great journey begins with strong roots. Ours began with a simple belief — that true quality comes from honesty, dedication, and staying connected to our roots.",
      "At KakadiKro, rooted in tradition and driven by innovation, we are committed to supporting better farming, healthier living, and a sustainable future.",
    ],
  },
  CROSSLIFE: {
    badge: "Cross Life",
    title: "CrossLife – Pure Nature, Happy Living.",
    paragraphs: [
      "Bringing the goodness of our farms closer to your family with naturally grown, organic, and pesticide-free food products, thoughtfully chosen for a healthier, happier life.",
      "Our roots remind us where we come from, while our ambitions inspire us to keep moving forward.",
    ],
  },
  CROSSLINE: {
    badge: "Cross Line",
    title: "CROSSLINE™ – Growing Better, Together.",
    paragraphs: [
      "Helping farmers grow with confidence through modern agricultural tools, improved equipment, and smart farming solutions that make their hard work easier and more rewarding.",
      "Our roots remind us where we come from, while our ambitions inspire us to keep moving forward.",
    ],
  },
};

/**
 * Category-aware brand story section.
 * Uses site heading/body colors and scales cleanly on mobile.
 */
export default function OurStoryBanner({
  variant = "general",
  className = "",
}: OurStoryBannerProps) {
  const story = stories[variant] ?? stories.general;

  return (
    <>
    <section className={`bg-page-texture w-full ${className}`} aria-label="Our Story">
    <Image
      src="/assets/OurStory.jpg"
      alt="Our Story — Every great journey begins with strong roots. Ours began with a simple belief — that true quality comes from honesty, dedication, and staying connected to our roots."
      width={2364}
      height={592}
      sizes="100vw"
      className="block h-auto w-full"
      priority={false}
    />
    </section>

    <section
      className={`w-full bg-transparent py-12 md:py-16 ${className}`}
      aria-label={story.title}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#F0DCC4]/55 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7A330F]">
            {story.badge}
          </span>
          <h2 className="mt-4 text-2xl font-bold text-[#003D4D] md:text-4xl">
            {story.title}
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-gray-600 md:text-base">
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
