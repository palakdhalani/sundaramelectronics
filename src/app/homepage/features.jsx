"use client";

import Image from "next/image";

const SEGMENTS = [
  {
    title: "Industrial",
    description:
      "Supporting the businesses that power India’s manufacturing economy through dependable procurement, technical expertise and supply chain capabilities.",
    image: "/hero-electronics.jpg",
    href: "#contact",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      </svg>
    ),
  },
  {
    title: "Commercial Infrastructure",
    description:
      "Enabling infrastructure, electrical and energy projects through integrated procurement solutions for every stage of project execution.",
    image: "/hero.jpeg",
    href: "#contact",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="2" width="16" height="20" rx="1" />
        <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
  },
  {
    title: "Residential Infrastructure",
    description:
      "Supporting India’s residential solar ecosystem through simplified procurement, reliable availability and fulfilment built for speed and scalability.",
    image: "/bldc_20250423172735133.jpeg",
    href: "#contact",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section
      id="business-segments"
      aria-label="Business Segments"
      className="w-full bg-white py-14 text-[#1C1C1C] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-12">
        {/* Section Header */}
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7B2D25]">
            BUSINESS SEGMENTS
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Three segments. One integrated supply engine.
          </h2>
        </div>

        {/* 3-Column Image Cards with Bottom-Up Hover Reveal */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SEGMENTS.map((segment) => (
            <div
              key={segment.title}
              className="group relative h-[500px] overflow-hidden bg-[#1C1C1C] shadow-lg sm:h-[560px]"
            >
              <Image
                src={segment.image}
                alt={segment.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Gradient Overlay (deepens on hover with #7B2D25 theme) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15 transition-colors duration-500 group-hover:from-[#4A1914]/95 group-hover:via-[#7B2D25]/65 group-hover:to-black/30" />

              {/* Bottom Content: Icon + Title + Hover-Revealed Description & CTA */}
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                <div className="mb-3 flex h-11 w-11 items-center justify-center border border-white/25 bg-white/15 text-white backdrop-blur-md">
                  {segment.icon}
                </div>

                <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  {segment.title}
                </h3>

                {/* Slides up & reveals on hover */}
                <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-rows-[1fr] group-hover:opacity-100">
                  <div className="overflow-hidden">
                    <p className="mt-3 text-sm leading-relaxed text-white/90">
                      {segment.description}
                    </p>
                    <a
                      href={segment.href}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#F3B0A8] transition-colors hover:text-white"
                    >
                      <span>Explore segment</span>
                      <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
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
// import { useState } from "react";
// import Image from "next/image";
//
// const FEATURES = [
//   {
//     title: "INDUSTRIAL",
//     subtitle:
//       "Supporting the businesses that power India’s manufacturing economy through dependable procurement, technical expertise and supply chain capabilities.",
//     cta: "Explore segment →",
//     image: "/hero-electronics.jpg",
//   },
//   {
//     title: "COMMERCIAL\nINFRASTRUCTURE",
//     subtitle:
//       "Enabling infrastructure, electrical and energy projects through integrated procurement solutions for every stage of project execution.",
//     cta: "Explore segment →",
//     image: "/hero.jpeg",
//   },
//   {
//     title: "RESIDENTIAL\nINFRASTRUCTURE",
//     subtitle:
//       "Supporting India’s residential solar ecosystem through simplified procurement, reliable availability and fulfilment built for speed and scalability.",
//     cta: "Explore segment →",
//     image: "/bldc_20250423172735133.jpeg",
//   },
// ];
//
// export default function Features() {
//   const [activeIndex, setActiveIndex] = useState(1);
//
//   return (
//     <section
//       aria-label="Business Segments"
//       className="w-full bg-[#fff] py-8 text-[#1C1C1C] sm:py-10"
//     >
//       <div className="mx-auto container px-6 sm:px-10 md:px-12">
//         <div className="mb-6">
//           <h2 className="text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
//             Business <span className="text-[#7B2D25]">Segments</span>
//           </h2>
//           <p className="mt-3 text-sm text-[#1C1C1C]/70 sm:text-base">
//             Three segments. One integrated supply engine.
//           </p>
//         </div>
//
//         <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
//         {/* Left Column: 3 Stacked Interactive Boxes */}
//         <div className="flex flex-col gap-4 lg:col-span-6">
//           {FEATURES.map((item, idx) => {
//             const isActive = idx === activeIndex;
//             return (
//               <button
//                 key={item.title}
//                 type="button"
//                 onMouseEnter={() => setActiveIndex(idx)}
//                 onClick={() => setActiveIndex(idx)}
//                 className={`group flex min-h-[115px] flex-1 flex-col justify-between rounded-none border p-5 text-left transition-all duration-300 ${
//                   isActive
//                     ? "border-[#7B2D25] bg-[#7B2D25] text-white shadow-lg"
//                     : "border-[#1C1C1C]/10 bg-white text-[#1C1C1C] hover:border-[#7B2D25]/40"
//                 }`}
//               >
//                 {/* Top-Right Title */}
//                 <div className="flex w-full justify-end">
//                   <h3 className="whitespace-pre-line text-right text-xl font-extrabold leading-tight tracking-tight uppercase sm:text-2xl">
//                     {item.title}
//                   </h3>
//                 </div>
//
//                 {/* Bottom Row: Subtitle Left + Arrow Right */}
//                 <div className="mt-6 flex items-end justify-between gap-4">
//                   <p
//                     className={`max-w-xs text-[11px] font-semibold leading-snug tracking-wider uppercase ${
//                       isActive ? "text-white/80" : "text-[#1C1C1C]/60"
//                     }`}
//                   >
//                     {item.subtitle}
//                   </p>
//                   <span
//                     aria-hidden="true"
//                     className={`text-xl font-light transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
//                       isActive ? "text-white" : "text-[#7B2D25]"
//                     }`}
//                   >
//                     ↗
//                   </span>
//                 </div>
//               </button>
//             );
//           })}
//         </div>
//
//         {/* Right Column: Large Rounded Image */}
//         <div className="relative min-h-[360px] overflow-hidden rounded-none bg-[#1C1C1C] shadow-lg lg:col-span-6 lg:min-h-[500px]">
//           <Image
//             src={FEATURES[activeIndex].image}
//             alt={FEATURES[activeIndex].title.replace("\n", " ")}
//             fill
//             sizes="(max-width: 1024px) 100vw, 50vw"
//             className="object-cover object-center transition-all duration-500"
//           />
//         </div>
//         </div>
//       </div>
//     </section>
//   );
// }
