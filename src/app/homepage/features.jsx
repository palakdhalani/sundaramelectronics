"use client";

import { useState } from "react";
import Image from "next/image";

const FEATURES = [
  {
    title: "INDUSTRIAL",
    subtitle: "HEAVY-DUTY CONTROL PANELS, SWITCHGEAR & PLANT AUTOMATION",
    image: "/hero-electronics.jpg",
  },
  {
    title: "COMMERCIAL\nINFRASTRUCTURE",
    subtitle: "SCALABLE POWER DISTRIBUTION FOR OFFICES, MALLS & COMPLEXES",
    image: "/hero.jpeg",
  },
  {
    title: "RESIDENTIAL\nINFRASTRUCTURE",
    subtitle: "ENERGY-EFFICIENT BLDC FANS & SAFE HOME ELECTRICAL SOLUTIONS",
    image: "/bldc_20250423172735133.jpeg",
  },
];

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section
      aria-label="Business Segments"
      className="w-full bg-[#fff] py-10 text-[#1C1C1C] sm:py-14"
    >
      <div className="mx-auto container sm:px-10 md:px-12">
        <h2 className="mb-10 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
          Business <span className="text-[#7B2D25]">Segments</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left Column: 3 Stacked Interactive Boxes */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          {FEATURES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.title}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group flex min-h-[155px] flex-1 flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 sm:p-7 ${
                  isActive
                    ? "border-[#7B2D25] bg-[#7B2D25] text-white shadow-lg"
                    : "border-[#1C1C1C]/10 bg-white text-[#1C1C1C] hover:border-[#7B2D25]/40"
                }`}
              >
                {/* Top-Right Title */}
                <div className="flex w-full justify-end">
                  <h3 className="whitespace-pre-line text-right text-xl font-extrabold leading-tight tracking-tight uppercase sm:text-2xl">
                    {item.title}
                  </h3>
                </div>

                {/* Bottom Row: Subtitle Left + Arrow Right */}
                <div className="mt-6 flex items-end justify-between gap-4">
                  <p
                    className={`max-w-xs text-[11px] font-semibold leading-snug tracking-wider uppercase ${
                      isActive ? "text-white/80" : "text-[#1C1C1C]/60"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                  <span
                    aria-hidden="true"
                    className={`text-xl font-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive ? "text-white" : "text-[#7B2D25]"
                    }`}
                  >
                    ↗
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Large Rounded Image */}
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl bg-[#1C1C1C] shadow-lg lg:col-span-6 lg:min-h-[500px]">
          <Image
            src={FEATURES[activeIndex].image}
            alt={FEATURES[activeIndex].title.replace("\n", " ")}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center transition-all duration-500"
          />
        </div>
        </div>
      </div>
    </section>
  );
}
