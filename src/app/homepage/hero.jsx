"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const HERO_WORDS = ["Simplified.", "Optimized.", "Streamlined."];

export default function Hero() {
  const rootRef = useRef(null);
  const maskRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const splitWrapRef = useRef(null);
  const contentRef = useRef(null);
  const heroLogoRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(HERO_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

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

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(maskRef.current, {
          width: "100%",
          height: "100%",
          borderRadius: "0px",
          opacity: 1,
        });
        gsap.set(splitWrapRef.current, { opacity: 0, pointerEvents: "none" });
        gsap.set([contentRef.current, heroLogoRef.current], {
          opacity: 1,
          y: 0,
        });
        window.dispatchEvent(new Event("hero-opened"));
        return;
      }

      const isMobile = window.innerWidth < 768;
      const slitH = isMobile ? 96 : 140;
      const circleSize = isMobile ? 128 : 190;
      const pillW = isMobile
        ? window.innerWidth * 0.84
        : Math.min(window.innerWidth * 0.68, 780);
      const pillH = isMobile ? 150 : 220;
      const splitOffset = isMobile ? 68 : 150;

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onComplete: () => {
          window.dispatchEvent(new Event("hero-opened"));
        },
      });

      gsap.set(maskRef.current, {
        width: 0,
        height: 0,
        borderRadius: 9999,
        opacity: 0,
      });
      gsap.set([contentRef.current, heroLogoRef.current], {
        opacity: 0,
        y: 24,
      });

      // Phase A: Vertical slit opening from exact center
      tl.to(
        maskRef.current,
        {
          width: isMobile ? 8 : 12,
          height: slitH,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        },
        0.2
      )
        // Phase B: Smooth expansion into a circle
        .to(maskRef.current, {
          width: circleSize,
          height: circleSize,
          borderRadius: 9999,
          duration: 0.75,
          ease: "power3.inOut",
        })
        // Phase C: Horizontal pill expansion + synchronized brand text split
        .to(
          maskRef.current,
          {
            width: pillW,
            height: pillH,
            borderRadius: 9999,
            duration: 0.95,
            ease: "power3.inOut",
          },
          "split"
        )
        .to(
          leftTextRef.current,
          {
            x: -splitOffset,
            opacity: 0.18,
            duration: 0.95,
            ease: "power3.inOut",
          },
          "split"
        )
        .to(
          rightTextRef.current,
          {
            x: splitOffset,
            opacity: 0.18,
            duration: 0.95,
            ease: "power3.inOut",
          },
          "split"
        )
        // Phase D: Continuous expansion from pill to full rectangular hero
        .to(
          maskRef.current,
          {
            width: "100%",
            height: "100%",
            borderRadius: "0px",
            duration: 1.05,
            ease: "power3.inOut",
          },
          "expand"
        )
        .to(
          splitWrapRef.current,
          {
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          "expand"
        )
        // Phase E: Reveal bottom-left logo & bottom-right heading + circular arrow button
        .to(
          [heroLogoRef.current, contentRef.current],
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
          },
          "-=0.4"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={rootRef}
      aria-label="Sundaram Electronics Hero"
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-white text-[#1C1C1C]"
    >
      {/* Expanding Shape Mask Container */}
      <div
        ref={maskRef}
        className="relative z-10 flex items-center justify-center overflow-hidden will-change-[width,height,border-radius]"
      >
        {/* Full-Bleed Background Image inside the expanding mask */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-screen w-screen -translate-x-1/2 -translate-y-1/2">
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
      </div>

      {/* Initial Centered Brand Text (splits horizontally in Phase C) */}
      <div
        ref={splitWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 select-none"
      >
        <div className="flex items-center justify-center gap-2 text-center text-2xl font-extrabold tracking-[0.14em] text-[#7B2D25] sm:gap-3 sm:text-4xl md:text-5xl lg:text-6xl">
          <span ref={leftTextRef} className="inline-block will-change-transform">
            SUNDARAM
          </span>
          <span ref={rightTextRef} className="inline-block will-change-transform">
            ELECTRONICS
          </span>
        </div>
      </div>

      {/* Hero Logo Slot (above heading on mobile, aligned left on desktop) */}
      <div
        id="hero-logo-slot"
        ref={heroLogoRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[310px] left-5 z-30 h-20 w-20 sm:bottom-32 sm:left-28 sm:h-44 sm:w-44 md:left-40 lg:left-52"
      />

      {/* Hero Content: Left-Aligned Block positioned in Lower-Middle/Right */}
      <div
        ref={contentRef}
        className="absolute inset-x-5 bottom-6 z-30 max-w-2xl text-left sm:inset-x-auto sm:right-14 sm:bottom-20 md:right-24"
      >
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
            className="border border-white/40 bg-white/10 px-6 py-3 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-[#7B2D25] hover:border-[#7B2D25] sm:text-sm"
          >
            Explore Solutions
          </a>
        </div>
      </div>
    </section>
  );
}
