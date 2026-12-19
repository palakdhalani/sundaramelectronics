"use client";

import { useState } from "react";
import Image from "next/image";

const PRODUCTS = [
  {
    id: "product-1",
    title: "U-Bend Tubes",
    image: "/bldc_20250423172735133.jpeg",
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M8 30V15a10 10 0 0 1 20 0v15" />
        <path d="M12 30V15a6 6 0 0 1 12 0v15" />
        <path d="M16 30V15a2 2 0 0 1 4 0v15" />
      </svg>
    ),
  },
  {
    id: "product-2",
    title: "Heat Exchanger Tubes",
    image: "/celing decorative fans.jpeg",
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <circle cx="18" cy="11" r="2.8" />
        <circle cx="14" cy="17" r="2.8" />
        <circle cx="22" cy="17" r="2.8" />
        <circle cx="10" cy="23" r="2.8" />
        <circle cx="18" cy="23" r="2.8" />
        <circle cx="26" cy="23" r="2.8" />
      </svg>
    ),
  },
  {
    id: "product-3",
    title: "Seamless Pipes",
    image: "/premuim celing fans.png",
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      >
        <circle cx="18" cy="12" r="4.5" />
        <circle cx="13" cy="22" r="4.5" />
        <circle cx="23" cy="22" r="4.5" />
      </svg>
    ),
  },
  {
    id: "product-4",
    title: "Instrumentation Tubes",
    image: "/standard celing fans.jpeg",
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
      >
        <circle cx="18" cy="12" r="4.5" />
        <circle cx="13" cy="22" r="4.5" />
        <circle cx="23" cy="22" r="4.5" />
      </svg>
    ),
  },
  {
    id: "product-5",
    title: "Welded Pipes",
    image: "/hero-electronics.jpg",
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      >
        <path d="M18 8a10 10 0 0 1 0 20" />
        <path d="M18 28a10 10 0 0 1 0-20" />
      </svg>
    ),
  },
  {
    id: "product-6",
    title: "Pipe Fittings",
    image: "/hero-bg.jpg",
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="butt"
      >
        <path d="M11 26c0-8.28 6.72-15 15-15" />
      </svg>
    ),
  },
  {
    id: "product-7",
    title: "Flanges & Headers",
    image: "/hero.jpeg",
    icon: (
      <svg
        className="h-9 w-9"
        viewBox="0 0 36 36"
        fill="currentColor"
      >
        <rect x="4" y="13" width="3" height="10" />
        <rect x="29" y="13" width="3" height="10" />
        <rect x="7" y="15" width="22" height="6" />
        <rect x="13" y="12" width="3" height="3" />
        <rect x="20" y="21" width="3" height="3" />
      </svg>
    ),
  },
];

export default function ThirdSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="products"
      aria-label="Our Products"
      className="w-full bg-white py-14 text-[#1C1C1C] sm:py-20"
    >
      <div className="mx-auto container px-6 sm:px-10 md:px-12">
        {/* Small Uppercase Section Heading */}
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#6B7280] sm:text-sm">
          OUR PRODUCTS
        </p>

        {/* Horizontal Expanding Image Accordion (Desktop/Tablet) + Vertical Tap Accordion (Mobile) */}
        <div
          onMouseLeave={() => setActiveIndex(null)}
          className="flex w-full flex-col sm:h-[440px] sm:flex-row sm:overflow-hidden lg:h-[480px]"
        >
          {PRODUCTS.map((product, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={product.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() =>
                  setActiveIndex((prev) => (prev === idx ? null : idx))
                }
                className={`relative w-full flex-none cursor-pointer overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-full sm:w-auto ${
                  isActive
                    ? "h-60 sm:flex-[3.8_1_0%]"
                    : "h-20 sm:flex-[1_1_0%]"
                }`}
              >
                {/* Background Product Image */}
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 35vw"
                  className="object-cover object-center"
                />

                {/* Subtle Dark Overlay (transitions smoothly on active) */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "bg-gradient-to-t from-black/80 via-black/25 to-black/15 opacity-100"
                      : "bg-gradient-to-t from-black/60 via-black/20 to-black/10 opacity-90"
                  }`}
                />

                {/* Bottom Icon + Title Reveal */}
                <div
                  className={`absolute inset-x-0 bottom-6 flex items-center px-5 text-white transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "justify-start gap-4" : "justify-center"
                  }`}
                >
                  <div className="shrink-0">{product.icon}</div>

                  <span
                    className={`whitespace-nowrap text-base font-bold tracking-wide text-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-lg ${
                      isActive
                        ? "translate-x-0 opacity-100 delay-150"
                        : "pointer-events-none w-0 -translate-x-3 overflow-hidden opacity-0"
                    }`}
                  >
                    {product.title}
                  </span>
                </div>
              </div>
            );
          })}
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
// const CATEGORIES = [
//   {
//     id: "bldc-fans",
//     // index: "01",
//     title: "BLDC Ceiling Fans",
//     description:
//       "Brushless DC motor technology delivering high-torque airflow with up to 65% lower power consumption.",
//     image: "/bldc_20250423172735133.jpeg",
//     href: "#blog",
//   },
//   {
//     id: "decorative-fans",
//     title: "Decorative Fans",
//     description:
//       "Sculpted aerodynamic blades and anti-dust finishes crafted for modern architectural interiors.",
//     image: "/celing decorative fans.jpeg",
//     href: "#blog",
//   },
//   {
//     id: "premium-fans",
//     title: "Premium Ceiling Fans",
//     description:
//       "Whisper-quiet double ball bearing performance engineered for luxury residential and commercial spaces.",
//     image: "/premuim celing fans.png",
//     href: "#blog",
//   },
//   {
//     id: "standard-fans",
//     title: "Standard & Heavy-Duty",
//     description:
//       "High-speed 100% copper-wound induction fans built for continuous, reliable everyday operation.",
//     image: "/standard celing fans.jpeg",
//     href: "#blog",
//   },
// ];
//
// export default function ThirdSection() {
//   const [activeId, setActiveId] = useState(null);
//
//   return (
//     <section
//       id="products"
//       aria-label="Main Product Categories"
//       className="w-full bg-[#fff] py-10 text-[#1C1C1C] sm:py-14"
//     >
//       <div className="mx-auto px-6 sm:px-10 md:px-12">
//         {/* Section Header */}
//         <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//           <div>
//             <p className="text-xs font-bold tracking-[0.2em] text-[#7B2D25] uppercase">
//               Product Categories
//             </p>
//             <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
//               Explore Our <span className="text-[#7B2D25]">Categories</span>
//             </h2>
//           </div>
//           <p className="max-w-md text-sm leading-relaxed text-[#1C1C1C]/70">
//             Hover or tap any category to explore our precision-engineered fan
//             and electrical product lines.
//           </p>
//         </div>
//
//         {/* Horizontal Expanding Cards Row */}
//         <div
//           onMouseLeave={() => setActiveId(null)}
//           className="flex flex-col gap-4 lg:h-[520px] lg:flex-row"
//         >
//           {CATEGORIES.map((cat) => {
//             const isActive = activeId === cat.id;
//             const hasActive = activeId !== null;
//
//             return (
//               <a
//                 key={cat.id}
//                 href={cat.href}
//                 onMouseEnter={() => setActiveId(cat.id)}
//                 onFocus={() => setActiveId(cat.id)}
//                 onClick={() => setActiveId(cat.id)}
//                 className={`group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-3xl bg-[#1C1C1C] p-6 text-white transition-[flex-grow,min-height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:p-7 lg:min-h-0 ${
//                   isActive
//                     ? "min-h-[340px] lg:flex-[2.6]"
//                     : hasActive
//                     ? "lg:flex-[0.8]"
//                     : "lg:flex-1"
//                 }`}
//               >
//                 {/* Background Product Image */}
//                 <Image
//                   src={cat.image}
//                   alt={cat.title}
//                   fill
//                   sizes="(max-width: 1024px) 100vw, 40vw"
//                   className={`object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
//                     isActive ? "scale-105" : "scale-100"
//                   }`}
//                 />
//
//                 {/* Readability Gradient Overlay */}
//                 <div
//                   className={`absolute inset-0 transition-opacity duration-500 ${
//                     isActive
//                       ? "bg-gradient-to-t from-[#1C1C1C]/95 via-[#1C1C1C]/45 to-[#1C1C1C]/20"
//                       : "bg-gradient-to-t from-[#1C1C1C]/90 via-[#1C1C1C]/35 to-[#1C1C1C]/25"
//                   }`}
//                 />
//
//                 {/* Bottom Content & Sequenced Hover Reveal */}
//                 <div className="relative z-10">
//                   <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
//                     {cat.title}
//                   </h3>
//
//                   <div
//                     className={`overflow-hidden transition-all duration-500 ease-out motion-reduce:transition-none ${
//                       isActive
//                         ? "mt-3 max-h-40 opacity-100 translate-y-0"
//                         : "mt-0 max-h-0 opacity-0 translate-y-3"
//                     }`}
//                   >
//                     <p className="max-w-md text-sm leading-relaxed text-white/80">
//                       {cat.description}
//                     </p>
//                     <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-white uppercase">
//                       <span className="border-b border-[#7B2D25] pb-0.5">
//                         Explore Collection
//                       </span>
//                       <span aria-hidden="true" className="text-[#7B2D25]">
//                         →
//                       </span>
//                     </span>
//                   </div>
//                 </div>
//               </a>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
