"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const BUTTONS = [
  { label: "Explore Solutions", href: "/#business-segments" },
  { label: "Product Categories", href: "/product-categories" },
];

export default function Hero({ content }) {
  const words = content.words.split(",").map((word) => word.trim()).filter(Boolean);
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(words[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = useState(false);
  const videoRef = useRef(null);

  // Plays only while the hero is on screen. With reduced motion, or if the
  // browser blocks it, the still first frame underneath stays visible.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const video = videoRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (words.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = words[wordIndex];
    let step;
    let delay;

    if (!isDeleting && charCount < word.length) {
      step = () => setCharCount((c) => c + 1);
      delay = 85;
    } else if (!isDeleting) {
      step = () => setIsDeleting(true);
      delay = 1400;
    } else if (charCount > 0) {
      step = () => setCharCount((c) => c - 1);
      delay = 50;
    } else {
      step = () => {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      };
      delay = 150;
    }

    const timeout = setTimeout(step, delay);
    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, wordIndex, words]);

  return (
    <section
      id="home"
      aria-label="Sundaram Electronics Hero"
      className="relative flex min-h-svh w-full items-center overflow-hidden bg-[#2B0E0B] pt-[84px]"
    >
      {/* Video with a maroon shade: darkest behind the text, clear on the right */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[84px] bottom-0">
        <Image
          src="/hero-video-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/hero-video-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#2B0E0B]/70 md:bg-transparent md:bg-[linear-gradient(90deg,rgba(43,14,11,0.9)_0%,rgba(43,14,11,0.78)_40%,rgba(43,14,11,0.3)_70%,rgba(43,14,11,0.1)_100%)]" />
      </div>

      <div className="relative z-10 w-full px-5 py-14 sm:px-12 lg:px-[12.5vw]">
        <h1 className="text-[clamp(2.5rem,4.4vw,4.75rem)] font-bold leading-[1.1] tracking-[-0.04em] text-white">
          <span className="block max-w-[9em]">{content.heading}</span>
          {words.length > 0 && (
            <>
              <span className="sr-only">{words[0]}</span>
              <span aria-hidden="true" className="block min-h-[1.1em] text-[#F0897B]">
                {words[wordIndex].slice(0, charCount)}
                <span className="ml-1 inline-block h-[0.8em] w-[3px] animate-pulse bg-[#F0897B] align-[-0.06em] motion-reduce:hidden" />
              </span>
            </>
          )}
        </h1>

        <p className="mt-6 text-lg font-bold tracking-[-0.01em] text-white sm:text-[22px]">
          {content.tagline}
        </p>

        <p className="mt-3 text-[11px] font-medium uppercase leading-relaxed tracking-[0.1em] text-white/90 sm:text-xs">
          {content.note}
        </p>

        <div className="mt-7 flex flex-wrap gap-3.5">
          {BUTTONS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="rounded-full bg-[linear-gradient(90deg,#8F342B,#C24A3C)] px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(194,74,60,0.35)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
