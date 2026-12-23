"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  {
    target: 26,
    suffix: "+",
    label: "Years of trust, since 2001",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    target: 300,
    suffix: "+",
    label: "Pincodes served",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    ),
  },
  {
    target: 6,
    suffix: "K+",
    label: "Customers served*",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="3" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a3 3 0 0 1 0 5.75" />
      </svg>
    ),
  },
  {
    target: 50,
    suffix: "K+",
    label: "SKU's",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
      </svg>
    ),
  },
  {
    target: 10,
    suffix: "+",
    label: "Authorised Brands",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
];

export default function StatsBox() {
  const [counts, setCounts] = useState(() => STATS.map(() => 0));
  const sectionRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setCounts(STATS.map((s) => s.target));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        const duration = 1600;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(
            STATS.map((s) => Math.max(1, Math.round(1 + (s.target - 1) * eased)))
          );
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Company Highlights"
      className="w-full bg-white py-10 sm:py-14"
    >
      <div className="mx-auto container px-6 sm:px-10 md:px-12">
        <div className="relative overflow-hidden rounded-xl bg-[#7B2D25] px-6 py-10 text-white shadow-xl sm:px-10 sm:py-12">
          {/* Subtle SE Monogram Watermark (from logo) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 140"
            className="pointer-events-none absolute -top-4 left-0 h-56 w-48 -rotate-12 select-none text-white/[0.08] sm:h-64 sm:w-56"
            fill="currentColor"
          >
            {/* Outer blocky S */}
            <path d="M24 10h72l14 14v24H76V34H44v22l66 20v40l-14 14H24L10 116V90h34v16h32V84L10 64V24L24 10z" />
            {/* Nested E in lower-right */}
            <path
              d="M68 68h28v10H78v8h14v10H78v8h18v10H68V68z"
              fill="#7B2D25"
            />
          </svg>

          {/* Subtle SE Monogram Watermark (from logo) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 140"
            className="pointer-events-none absolute -top-4 left-0 h-56 w-48 -rotate-12 select-none text-white/[0.08] sm:h-64 sm:w-56"
            fill="currentColor"
          >
            {/* Outer blocky S */}
            <path d="M24 10h72l14 14v24H76V34H44v22l66 20v40l-14 14H24L10 116V90h34v16h32V84L10 64V24L24 10z" />
            {/* Nested E in lower-right */}
            <path
              d="M68 68h28v10H78v8h14v10H78v8h18v10H68V68z"
              fill="#7B2D25"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white">
                  {stat.icon}
                </div>
                <p className="mt-4 text-3xl font-extrabold tracking-tight tabular-nums text-white sm:text-4xl">
                  {counts[idx]}
                  {stat.suffix}
                </p>
                <p className="mt-1.5 max-w-[170px] text-xs leading-snug text-white/80 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
