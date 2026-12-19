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

export default function Clients() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="clients"
      aria-label="Our Manufacturing Partners"
      className="w-full overflow-hidden bg-[#FAF8F5] py-16 text-[#1C1C1C] sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        {/* Centered Pill Eyebrow */}
        <span className="inline-block rounded-full bg-[#7B2D25]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B2D25]">
          INDUSTRIAL TRUST
        </span>

        {/* Centered Heading */}
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
          Our Manufacturing Partners
        </h2>

        {/* Centered Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
          Working alongside India&apos;s most trusted brands to power the next
          generation of industrial manufacturing and infrastructure.
        </p>
      </div>

      {/* Right-to-Left Marquee (Pause on Hover) */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="mt-14 w-full select-none overflow-hidden"
      >
        <div
          className="clients-marquee flex w-max items-center gap-14 sm:gap-20"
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
        @keyframes clientsMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .clients-marquee {
          animation: clientsMarquee 38s linear infinite;
        }
        .clients-marquee:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .clients-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

// ============================================================================
// PREVIOUS UI (COMMENTED OUT)
// ============================================================================
// import Image from "next/image";
//
// const CLIENT_LOGOS = [
//   { src: "/amnsindia.png", alt: "AM/NS India" },
//   { src: "/ashapura.png", alt: "Ashapura Group" },
//   { src: "/awl.png", alt: "AWL" },
//   { src: "/bfcl.png", alt: "BFCL" },
//   { src: "/bhujpolymers.png", alt: "Bhuj Polymers" },
//   { src: "/bngroup.png", alt: "BN Group" },
//   { src: "/dee.png", alt: "DEE" },
//   { src: "/friendsgroup.png", alt: "Friends Group" },
//   { src: "/gallantt.jpeg", alt: "Gallantt", small: true },
//   { src: "/gokul.png", alt: "Gokul Agro" },
//   { src: "/jaquar.png", alt: "Jaquar" },
//   { src: "/jindalsaw.png", alt: "Jindal Saw" },
//   { src: "/oswal.png", alt: "Oswal" },
//   { src: "/pantanjali.png", alt: "Patanjali" },
//   { src: "/podar.png", alt: "Podar" },
//   { src: "/ratnamani.png", alt: "Ratnamani" },
//   { src: "/ratnamani finow.png", alt: "Ratnamani Finow" },
//   { src: "/shreerenuka.png", alt: "Shree Renuka Sugars" },
//   { src: "/shreeyam.png", alt: "Shreeyam" },
//   { src: "/shridutt.png", alt: "Shridutt" },
//   { src: "/ultratech.png", alt: "UltraTech" },
//   { src: "/venus.png", alt: "Venus" },
//   { src: "/welspun.png", alt: "Welspun Group", large: true },
// ];
//
// export default function Clients() {
//   return (
//     <section
//       id="clients"
//       aria-label="Our Clients"
//       className="w-full bg-white py-10 text-[#1C1C1C] sm:py-14"
//     >
//       <div className="mx-auto container px-6 sm:px-10 md:px-12">
//         {/* Top-Left Bold Uppercase Heading */}
//         <h2 className="text-2xl font-black tracking-wide text-[#1C1C1C] uppercase sm:text-3xl">
//           Our <span className="text-[#7B2D25]">Clients</span>
//         </h2>
//
//         {/* Architectural Hairline Grid (6 Columns matching reference) */}
//         <div className="mt-8 grid grid-cols-2 border-t border-l border-[#1C1C1C]/15 sm:grid-cols-3 lg:grid-cols-6">
//           {CLIENT_LOGOS.map((client) => (
//             <div
//               key={client.src}
//               className="group flex h-32 items-center justify-center border-r border-b border-[#1C1C1C]/15 bg-white p-4 transition-colors duration-200 hover:bg-[#7B2D25]/[0.04] sm:h-36"
//             >
//               <div className="relative h-16 w-36">
//                 <Image
//                   src={client.src}
//                   alt={client.alt}
//                   fill
//                   unoptimized
//                   sizes="144px"
//                   className="object-contain object-center transition-transform duration-300 group-hover:scale-105"
//                 />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
