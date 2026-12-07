"use client";

import { Award, Package, Smile } from "lucide-react";

export default function WhyChooseUs() {
  const badge = "Why Choose Us";
  const items = [
    {
      icon: Award,
      title: "Quality Products",
      description: "Delivering top-notch quality every time.",
    },
    {
      icon: Package,
      title: "Premium Spice Selection",
      description:
        "Discover our premium spice selection for authentic flavors.",
    },
    {
      icon: Smile,
      title: "Happy Customers",
      description: "Committed to customer satisfaction.",
    },
  ];

  return (
    <section className="mt-10 py-12">
      <div className="text-center mb-10">
        {badge && (
          <span className="inline-flex rounded-full bg-[#F0DCC4]/55 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7A330F] mb-4">
            {badge}
          </span>
        )}
        <h2 className="text-3xl md:text-4xl font-bold text-[#003D4D]">
          Why Shop With Us
        </h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Discover what makes our products stand out from the rest
          </p>
        </div>
      <div className="max-w-6xl mx-auto px-4 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="flex items-start gap-4 group transition-all"
            >
              <div className="rounded-full bg-[#eef6ea] p-3 text-[#003d4d] transition-transform group-hover:scale-110">
                <Icon size={26} strokeWidth={2} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#003D4D]">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
