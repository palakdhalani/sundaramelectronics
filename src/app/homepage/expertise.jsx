"use client";

import { useState } from "react";
import LogoImage from "./logo-image";

export default function Expertise({ content, clients }) {
  const logos = clients.filter(({ image }) => image);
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
          {content.eyebrow}
        </span>

        {/* Centered Heading */}
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
          {content.heading}
        </h2>

        {/* Centered Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
          {content.body}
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
          {[...logos, ...logos].map((logo, idx) => (
            <LogoImage key={idx} logo={logo} />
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
