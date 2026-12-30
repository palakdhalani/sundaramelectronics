"use client";

import { useState } from "react";
import Image from "next/image";

const HEIGHTS = {
  small: "h-9 sm:h-10",
  normal: "h-14 sm:h-16",
  large: "h-24 sm:h-28",
  xl: "h-40 sm:h-48",
};

// Enough logos to fill a wide screen, so a short list leaves no gap
const MIN_LOGOS = 16;

// The moving logo strip of the Clients and Expertise sections (pauses on hover)
export default function LogoStrip({ items }) {
  const [paused, setPaused] = useState(false);
  const logos = items.filter(({ image }) => image);
  if (logos.length === 0) return null;

  const half = Array(Math.ceil(MIN_LOGOS / logos.length)).fill(logos).flat();

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="mt-14 w-full select-none overflow-hidden"
    >
      <div
        className="logo-marquee flex w-max items-center gap-14 sm:gap-20"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      >
        {[...half, ...half].map((logo, index) => (
          <div key={index} className="flex shrink-0 items-center justify-center">
            <Image
              src={logo.image}
              alt={index < logos.length ? logo.title : ""}
              width={320}
              height={180}
              className={`w-auto object-contain ${HEIGHTS[logo.size] ?? HEIGHTS.normal}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
