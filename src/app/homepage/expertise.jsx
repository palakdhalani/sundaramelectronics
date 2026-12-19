"use client";

import { useState } from "react";
import Image from "next/image";

const CLIENT_LOGOS = [
  { src: "/amnsindia.png", alt: "AM/NS India" },
  { src: "/ashapura.png", alt: "Ashapura Group", large: true },
  { src: "/awl.png", alt: "AWL" },
  { src: "/bfcl.png", alt: "BFCL", large: true },
  { src: "/bhujpolymers.png", alt: "Bhuj Polymers", large: true },
  { src: "/bngroup.png", alt: "BN Group" },
  { src: "/dee.png", alt: "DEE" },
  { src: "/friendsgroup.png", alt: "Friends Group" },
  { src: "/gallantt.jpeg", alt: "Gallantt", small: true },
  { src: "/gokul.png", alt: "Gokul Agro" },
  { src: "/jaquar.png", alt: "Jaquar" },
  { src: "/jindalsaw.png", alt: "Jindal Saw", large: true },
  { src: "/oswal.png", alt: "Oswal" },
  { src: "/pantanjali.png", alt: "Patanjali" },
  { src: "/podar.png", alt: "Podar" },
  { src: "/ratnamani.png", alt: "Ratnamani", large: true },
  { src: "/ratnamani finow.png", alt: "Ratnamani Finow", xl: true },
  { src: "/shreerenuka.png", alt: "Shree Renuka Sugars" },
  { src: "/shreeyam.png", alt: "Shreeyam" },
  { src: "/shridutt.png", alt: "Shridutt" },
  { src: "/ultratech.png", alt: "UltraTech" },
  { src: "/venus.png", alt: "Venus" },
  { src: "/welspun.png", alt: "Welspun Group", large: true },
];

export default function Expertise() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="expertise"
      aria-label="Our Expertise Includes"
      className="w-full overflow-hidden bg-white py-16 text-[#1C1C1C] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        {/* Centered Pill Eyebrow */}
        <span className="inline-block rounded-full bg-[#7B2D25]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B2D25]">
          Authorised Dealer
        </span>

        {/* Centered Heading */}
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
          Our Expertise Includes
        </h2>

        {/* Centered Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
          Ensuring reliability and durability by integrating world-class
          components from these industry-leading brands.
        </p>
      </div>

      {/* Right-to-Left Marquee (Pause on Hover) */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="mt-14 w-full select-none overflow-hidden"
      >
        <div
          className="expertise-marquee flex w-max items-center gap-14 sm:gap-20"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
            <div
              key={`${logo.alt}-${idx}`}
              className="flex shrink-0 items-center justify-center"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={320}
                height={180}
                className={`w-auto object-contain ${
                  logo.xl
                    ? "h-40 sm:h-48"
                    : logo.large
                      ? "h-24 sm:h-28"
                      : logo.small
                        ? "h-9 sm:h-10"
                        : "h-14 sm:h-16"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes expertiseMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .expertise-marquee {
          animation: expertiseMarquee 38s linear infinite;
        }
        .expertise-marquee:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .expertise-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
