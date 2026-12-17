"use client";

import { useState } from "react";
import Image from "next/image";

const CATEGORIES = [
  {
    id: "bldc-fans",
    // index: "01",
    title: "BLDC Ceiling Fans",
    description:
      "Brushless DC motor technology delivering high-torque airflow with up to 65% lower power consumption.",
    image: "/bldc_20250423172735133.jpeg",
    href: "#blog",
  },
  {
    id: "decorative-fans",
    title: "Decorative Fans",
    description:
      "Sculpted aerodynamic blades and anti-dust finishes crafted for modern architectural interiors.",
    image: "/celing decorative fans.jpeg",
    href: "#blog",
  },
  {
    id: "premium-fans",
    title: "Premium Ceiling Fans",
    description:
      "Whisper-quiet double ball bearing performance engineered for luxury residential and commercial spaces.",
    image: "/premuim celing fans.png",
    href: "#blog",
  },
  {
    id: "standard-fans",
    title: "Standard & Heavy-Duty",
    description:
      "High-speed 100% copper-wound induction fans built for continuous, reliable everyday operation.",
    image: "/standard celing fans.jpeg",
    href: "#blog",
  },
];

export default function ThirdSection() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section
      id="products"
      aria-label="Main Product Categories"
      className="w-full bg-[#fff] py-10 text-[#1C1C1C] sm:py-14"
    >
      <div className="mx-auto px-6 sm:px-10 md:px-12">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#7B2D25] uppercase">
              Product Categories
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
              Explore Our <span className="text-[#7B2D25]">Categories</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#1C1C1C]/70">
            Hover or tap any category to explore our precision-engineered fan
            and electrical product lines.
          </p>
        </div>

        {/* Horizontal Expanding Cards Row */}
        <div
          onMouseLeave={() => setActiveId(null)}
          className="flex flex-col gap-4 lg:h-[520px] lg:flex-row"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeId === cat.id;
            const hasActive = activeId !== null;

            return (
              <a
                key={cat.id}
                href={cat.href}
                onMouseEnter={() => setActiveId(cat.id)}
                onFocus={() => setActiveId(cat.id)}
                onClick={() => setActiveId(cat.id)}
                className={`group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-3xl bg-[#1C1C1C] p-6 text-white transition-[flex-grow,min-height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:p-7 lg:min-h-0 ${
                  isActive
                    ? "min-h-[340px] lg:flex-[2.6]"
                    : hasActive
                    ? "lg:flex-[0.8]"
                    : "lg:flex-1"
                }`}
              >
                {/* Background Product Image */}
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className={`object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isActive ? "scale-105" : "scale-100"
                  }`}
                />

                {/* Readability Gradient Overlay */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-[#1C1C1C]/95 via-[#1C1C1C]/45 to-[#1C1C1C]/20"
                      : "bg-gradient-to-t from-[#1C1C1C]/90 via-[#1C1C1C]/35 to-[#1C1C1C]/25"
                  }`}
                />

                {/* Bottom Content & Sequenced Hover Reveal */}
                <div className="relative z-10">
                  <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    {cat.title}
                  </h3>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "mt-3 max-h-40 opacity-100 translate-y-0"
                        : "mt-0 max-h-0 opacity-0 translate-y-3"
                    }`}
                  >
                    <p className="max-w-md text-sm leading-relaxed text-white/80">
                      {cat.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-white uppercase">
                      <span className="border-b border-[#7B2D25] pb-0.5">
                        Explore Collection
                      </span>
                      <span aria-hidden="true" className="text-[#7B2D25]">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
