"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const HIGHLIGHTS = [
  "Diversified Operations",
  "Regional Expertise",
  "Asset-Backed Infrastructure",
  "Global Market Reach",
  "Strategic Port Presence",
  "Consistent Performance",
];

const COLLAGE_IMAGES = [
  { src: "/hero-electronics.jpg", alt: "Industrial operations" },
  { src: "/hero-bg.jpg", alt: "Infrastructure and logistics" },
  { src: "/hero.jpeg", alt: "Manufacturing facility" },
  { src: "/hero-electronics.jpg", alt: "Engineering excellence" },
];

export default function AboutUsSection() {
  const [years, setYears] = useState(1);
  const badgeRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = badgeRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setYears(40);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        const target = 40;
        const duration = 1500;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setYears(Math.max(1, Math.round(1 + (target - 1) * eased)));
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about-us"
      aria-label="About Us"
      className="w-full bg-white py-20 text-[#1C1C1C] sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 md:px-12">
        {/* Left Column: Tinted Backdrop Image + Dot Grid + 2x2 Collage + Experience Badge */}
        <div className="relative h-[520px] sm:h-[620px] lg:col-span-6">
          {/* Dot Grid Pattern (Behind tinted image, slides left-right) */}
          <div
            aria-hidden="true"
            className="dot-grid-pulse pointer-events-none absolute -top-2 right-2 z-0 hidden h-40 w-36 sm:block"
            style={{
              backgroundImage:
                "radial-gradient(#C83E37 1.75px, transparent 1.75px)",
              backgroundSize: "14px 14px",
            }}
          />
          <style jsx>{`
            @keyframes dotGridPulse {
              0%,
              100% {
                transform: translateX(-18px);
              }
              50% {
                transform: translateX(16px);
              }
            }
            .dot-grid-pulse {
              animation: dotGridPulse 8s ease-in-out infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .dot-grid-pulse {
                animation: none;
              }
            }
          `}</style>

          {/* Main Tinted Background Image */}
          <div className="absolute left-0 top-0 z-10 h-full w-[76%] overflow-hidden rounded-none shadow-md">
            <Image
              src="/hero-bg.jpg"
              alt="Industrial backdrop"
              fill
              sizes="(max-width: 1024px) 80vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#7B2D25]/65 mix-blend-multiply" />
          </div>

          {/* Overlapping 2x2 Image Collage (no outer white frame, thin inner dividers) */}
          <div className="absolute right-0 top-[20%] z-20 w-[62%] shadow-2xl sm:w-[60%]">
            <div className="grid grid-cols-2 gap-[2px] bg-[#7B2D25]/40">
              {COLLAGE_IMAGES.map((item, idx) => (
                <div
                  key={`${item.src}-${idx}`}
                  className="relative aspect-[3/3.4] overflow-hidden bg-[#F8F7F4]"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 35vw, 20vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 40+ Years of Experience Badge with Folded Ribbon */}
          <div
            ref={badgeRef}
            className="absolute -bottom-5 right-[10%] z-30 w-40 sm:w-44"
          >
            {/* Folded ribbon triangle on bottom-left */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 -left-6 h-0 w-0 border-b-[16px] border-b-transparent border-r-[24px] border-r-[#5A1812]"
            />
            <div className="bg-[#7B2D25] px-5 py-6 text-center text-white shadow-xl">
              <p className="text-5xl font-extrabold leading-none tabular-nums sm:text-6xl">
                {years}
              </p>
              <p className="mt-2 text-base font-semibold leading-snug text-white/95 sm:text-lg">
                + Years of
                <br />
                Experience
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Eyebrow + Heading + Description + Feature Box + CTA */}
        <div className="flex flex-col justify-center lg:col-span-6 lg:min-h-[620px]">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7B2D25]">
            ABOUT FRIENDS GROUP
          </p>

          <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-[#1C1C1C] sm:text-5xl">
            Building Industries. Enabling Economies.
          </h2>

          <p className="mt-8 text-sm leading-relaxed text-[#4B5563] sm:text-base sm:leading-7">
            Founded in 1980 at Kandla Port, Friends Group began its journey
            with a clear commitment to reliability, ethics, and operational
            excellence. What started as a port-centric services enterprise has
            evolved into a diversified business group with a strong industrial
            foundation.
          </p>

          {/* Highlighted 2-Column Feature Box */}
          <div className="mt-9 border-l-4 border-[#7B2D25] bg-[#7B2D25]/[0.06] px-6 py-6">
            <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#1C1C1C]"
                >
                  <span className="text-xs font-bold text-[#7B2D25]">
                    &raquo;
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <a
              href="#contact"
              className="group relative inline-block overflow-hidden rounded-none bg-[#7B2D25] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#66241D] hover:shadow-lg"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-[25deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-700 ease-out group-hover:left-[130%]"
              />
              <span className="relative z-10">
                Discover More About Friends Group
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// PREVIOUS UI (COMMENTED OUT)
// ============================================================================
// "use client";
//
// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
//
// gsap.registerPlugin(ScrollTrigger);
//
// const MAIN_SLIDES = [
//   "/hero-electronics.jpg",
//   "/hero-bg.jpg",
//   "/hero.jpeg",
// ];
//
// export default function AboutUsSection() {
//   const sectionRef = useRef(null);
//   const headingRef = useRef(null);
//   const descRef = useRef(null);
//   const card1Ref = useRef(null);
//   const card2Ref = useRef(null);
//   const card3Ref = useRef(null);
//   const card4Ref = useRef(null);
//   const rightOuterRef = useRef(null);
//   const rightScrollRef = useRef(null);
//
//   const [activeSlide, setActiveSlide] = useState(0);
//
//   useEffect(() => {
//     const prefersReducedMotion =
//       typeof window !== "undefined" &&
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     if (prefersReducedMotion) return;
//
//     const interval = setInterval(() => {
//       setActiveSlide((prev) => (prev + 1) % MAIN_SLIDES.length);
//     }, 5500);
//
//     return () => clearInterval(interval);
//   }, []);
//
//   useLayoutEffect(() => {
//     const prefersReducedMotion =
//       typeof window !== "undefined" &&
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//
//     if (prefersReducedMotion) return;
//
//     const ctx = gsap.context(() => {
//       // System A: Directional Entrance + Text Reveal
//       const entranceTl = gsap.timeline({
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top 80%",
//           toggleActions: "play reverse play reverse",
//         },
//       });
//
//       entranceTl
//         .fromTo(
//           headingRef.current,
//           { y: 50, opacity: 0 },
//           { y: 0, opacity: 1, duration: 0.95, ease: "power4.out" },
//           0
//         )
//         .fromTo(
//           descRef.current,
//           { y: 30, opacity: 0 },
//           { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
//           0.15
//         )
//         .fromTo(
//           card1Ref.current,
//           { x: -80, opacity: 0 },
//           { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
//           0.25
//         )
//         .fromTo(
//           card2Ref.current,
//           { x: 80, opacity: 0 },
//           { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
//           0.32
//         )
//         .fromTo(
//           card3Ref.current,
//           { y: 60, opacity: 0 },
//           { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
//           0.38
//         )
//         .fromTo(
//           card4Ref.current,
//           { y: -60, opacity: 0 },
//           { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
//           0.44
//         )
//         .fromTo(
//           rightOuterRef.current,
//           { y: 120, scale: 0.9, opacity: 0 },
//           { y: 0, scale: 1, opacity: 1, duration: 1.3, ease: "expo.out" },
//           0.1
//         );
//
//       // System B: Scroll-Based Parallax on Right Focal Image (Desktop >= 1024px)
//       const mm = gsap.matchMedia();
//       mm.add("(min-width: 1024px)", () => {
//         gsap.to(rightScrollRef.current, {
//           scale: 1.1,
//           ease: "none",
//           scrollTrigger: {
//             trigger: sectionRef.current,
//             start: "top bottom",
//             end: "bottom top",
//             scrub: 1,
//           },
//         });
//       });
//     }, sectionRef);
//
//     return () => ctx.revert();
//   }, []);
//
//   return (
//     <section
//       id="about-us"
//       ref={sectionRef}
//       aria-label="About Sundaram Electronics"
//       className="w-full overflow-hidden bg-white py-14 text-[#1C1C1C] sm:py-20"
//     >
//       <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 md:px-12">
//         {/* Left Column: Heading + Description + 2x2 Bento Grid */}
//         <div className="lg:col-span-6">
//           <h2
//             ref={headingRef}
//             className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#1C1C1C] sm:text-5xl lg:text-6xl"
//           >
//             Discover{" "}
//             <span className="bg-[#7B2D25]/15 px-2 text-[#7B2D25]">
//               Reliable
//             </span>
//             <br />
//             Power with Us
//           </h2>
//
//           <p
//             ref={descRef}
//             className="mt-5 max-w-md text-sm leading-relaxed text-[#1C1C1C]/70 sm:text-base"
//           >
//             Made in India, for the World. From Gandhidham to 65+ cities, our
//             engineering team delivers precision BLDC fans and industrial
//             electrical solutions built to last.
//           </p>
//
//           {/* 2x2 Bento Action Grid */}
//           <div className="mt-8 grid max-w-lg grid-cols-2 gap-3.5">
//             {/* Top-Left: Text Card */}
//             <a
//               ref={card1Ref}
//               href="#products"
//               className="group flex h-24 items-center justify-between rounded-2xl border border-[#1C1C1C]/10 bg-[#F8F7F4] px-5 transition-colors hover:border-[#7B2D25]"
//             >
//               <div>
//                 <p className="text-[11px] font-medium text-[#1C1C1C]/60">
//                   Explore
//                 </p>
//                 <p className="text-lg font-extrabold text-[#1C1C1C]">
//                   Products
//                 </p>
//               </div>
//               <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1C1C] text-xs text-white transition-transform group-hover:scale-110 group-hover:bg-[#7B2D25]">
//                 →
//               </span>
//             </a>
//
//             {/* Top-Right: Image Pill */}
//             <a
//               ref={card2Ref}
//               href="#blog"
//               className="group relative h-24 overflow-hidden rounded-2xl bg-[#1C1C1C]"
//             >
//               <Image
//                 src="/hero-electronics.jpg"
//                 alt="Industrial control panels"
//                 fill
//                 sizes="250px"
//                 className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
//               />
//               <span className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-[#1C1C1C] shadow">
//                 ↗
//               </span>
//             </a>
//
//             {/* Bottom-Left: Image Pill */}
//             <a
//               ref={card3Ref}
//               href="#presence"
//               className="group relative h-24 overflow-hidden rounded-2xl bg-[#1C1C1C]"
//             >
//               <Image
//                 src="/hero-bg.jpg"
//                 alt="Manufacturing facility"
//                 fill
//                 sizes="250px"
//                 className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
//               />
//               <span className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-[#1C1C1C] shadow">
//                 ↗
//               </span>
//             </a>
//
//             {/* Bottom-Right: Text Card */}
//             <a
//               ref={card4Ref}
//               href="#contact"
//               className="group flex h-24 items-center justify-between rounded-2xl border border-[#1C1C1C]/10 bg-[#F8F7F4] px-5 transition-colors hover:border-[#7B2D25]"
//             >
//               <div>
//                 <p className="text-[11px] font-medium text-[#1C1C1C]/60">
//                   Connect
//                 </p>
//                 <p className="text-lg font-extrabold text-[#1C1C1C]">
//                   With Us
//                 </p>
//               </div>
//               <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#7B2D25] text-xs text-white transition-transform group-hover:scale-110">
//                 →
//               </span>
//             </a>
//           </div>
//         </div>
//
//         {/* Right Column: Large Rounded Focal Image with Crossfade + Ken Burns + Scroll Parallax */}
//         <div ref={rightOuterRef} className="lg:col-span-6">
//           <div className="relative h-[420px] w-full overflow-hidden rounded-3xl bg-[#F8F7F4] shadow-xl sm:h-[540px]">
//             <div ref={rightScrollRef} className="relative h-full w-full">
//               {MAIN_SLIDES.map((src, idx) => (
//                 <div
//                   key={src}
//                   className={`absolute inset-0 transition-all duration-[1800ms] ease-in-out ${
//                     activeSlide === idx
//                       ? "scale-105 opacity-100"
//                       : "scale-100 opacity-0"
//                   }`}
//                 >
//                   <Image
//                     src={src}
//                     alt="Sundaram Electronics showcase"
//                     fill
//                     priority={idx === 0}
//                     sizes="(max-width: 1024px) 100vw, 50vw"
//                     className="object-cover object-center"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
