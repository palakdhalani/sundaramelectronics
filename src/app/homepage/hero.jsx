"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const HERO_WORDS = ["Simplified.", "Optimized.", "Streamlined."];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(HERO_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    window.dispatchEvent(new Event("hero-opened"));
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const currentWord = HERO_WORDS[wordIndex];
    let timeout;

    if (!isDeleting && charCount < currentWord.length) {
      timeout = setTimeout(() => setCharCount((c) => c + 1), 85);
    } else if (!isDeleting && charCount === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1400);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => setCharCount((c) => c - 1), 50);
    } else if (isDeleting && charCount === 0) {
      setIsDeleting(false);
      setWordIndex((i) => (i + 1) % HERO_WORDS.length);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, wordIndex]);

  return (
    <section
      id="home"
      aria-label="Sundaram Electronics Hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black"
    >
      {/* Full-Bleed Background Image */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <Image
          src="/bgimage.jpeg"
          alt="Sundaram Electronics industrial manufacturing"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/40" />
      </div>

      {/* Hero Logo Slot (above heading on mobile, aligned left on desktop) */}
      <div
        id="hero-logo-slot"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[310px] left-5 z-30 h-20 w-20 sm:bottom-32 sm:left-28 sm:h-44 sm:w-44 md:left-40 lg:left-52"
      />

      {/* Hero Content: Left-Aligned Block positioned in Lower-Middle/Right */}
      <div className="absolute inset-x-5 bottom-6 z-30 max-w-2xl text-left sm:inset-x-auto sm:right-14 sm:bottom-20 md:right-24">
        <h1 className="text-2xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
          Procurement &amp;
          <br />
          Sourcing
          <br />
          <span className="inline-block min-h-[1.15em] text-[#E06D61]">
            {HERO_WORDS[wordIndex].slice(0, charCount)}
            <span className="ml-0.5 inline-block h-[0.9em] w-[3px] animate-pulse bg-[#E06D61] align-middle" />
          </span>
        </h1>

        <p className="mt-4 text-sm font-semibold text-white/95 sm:text-base">
          Keeping India&apos;s businesses running since 1978
        </p>

        <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/70 sm:text-xs">
          INDUSTRIAL &middot; COMMERCIAL INFRASTRUCTURE &middot; RESIDENTIAL
          INFRASTRUCTURE
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href="#products"
            className="bg-[#7B2D25] px-6 py-3 text-xs font-bold text-white shadow-md transition-colors hover:bg-[#5E211B] sm:text-sm"
          >
            Explore DigiServe
          </a>
          <a
            href="#business-segments"
            className="border border-white/40 bg-white/10 px-6 py-3 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:border-[#7B2D25] hover:bg-[#7B2D25] sm:text-sm"
          >
            Explore Solutions
          </a>
        </div>
      </div>
    </section>
  );
}
