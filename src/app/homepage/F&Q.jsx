// "use client";

// import { useState } from "react";

// const LEFT_FAQS = [
//   {
//     q: "What industries does Sundaram Electronics serve?",
//     a: "We supply industrial-grade electrical components, BLDC fans, control panels, and precision electronics to steel, pipe manufacturing, infrastructure, chemical, and agro-processing plants across India and internationally.",
//   },
//   {
//     q: "How much energy do BLDC ceiling fans save?",
//     a: "Our BLDC ceiling fans consume up to 65% less electricity than conventional induction fans while delivering higher air delivery and whisper-quiet operation.",
//   },
//   {
//     q: "Do you provide custom-engineered control panels?",
//     a: "Yes. Our engineering team designs and manufactures custom switchgear, relay panels, and smart monitoring enclosures tailored to your exact load and compliance specifications.",
//   },
//   {
//     q: "Do you supply across all regions in India?",
//     a: "Yes, we have a pan-India distribution network covering 65+ cities across West, North, South, and East India from our Gandhidham headquarters.",
//   },
// ];

// const RIGHT_FAQS = [
//   {
//     q: "What is the typical delivery timeline?",
//     a: "Standard electrical assemblies and fans are dispatched within 1–2 weeks. Custom control panels and turnkey automation systems typically take 3–6 weeks.",
//   },
//   {
//     q: "Are your components tested for continuous load?",
//     a: "Every unit undergoes strict quality assurance, thermal load testing, and insulation checks before dispatch to ensure reliable 24/7 industrial performance.",
//   },
//   {
//     q: "How can we contact customer support?",
//     a: "You can reach us directly at sales@sundaramelectricals.com or call +91 98252 29303 / +91 99794 47944 for technical assistance.",
//   },
//   {
//     q: "What warranty do you offer on your products?",
//     a: "We offer up to 5 years onsite warranty on BLDC motors and comprehensive coverage across our industrial and commercial product lines.",
//   },
// ];

// function FaqCard({ item, isOpen, onToggle }) {
//   return (
//     <div className="rounded-2xl border border-[#1C1C1C]/8 bg-[#F8F7F4] transition-colors duration-200 hover:border-[#7B2D25]/30">
//       <button
//         type="button"
//         onClick={onToggle}
//         aria-expanded={isOpen}
//         className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
//       >
//         <span className="text-sm font-semibold text-[#1C1C1C] sm:text-base">
//           {item.q}
//         </span>
//         <span
//           aria-hidden="true"
//           className="shrink-0 text-xl font-light text-[#7B2D25]"
//         >
//           {isOpen ? "−" : "+"}
//         </span>
//       </button>

//       {isOpen && (
//         <div className="px-6 pb-5 text-sm leading-relaxed text-[#1C1C1C]/65">
//           {item.a}
//         </div>
//       )}
//     </div>
//   );
// }

// export default function FAQ() {
//   const [openKey, setOpenKey] = useState(null);

//   const toggle = (key) => setOpenKey((prev) => (prev === key ? null : key));

//   return (
//     <section
//       id="faq"
//       aria-label="Frequently Asked Questions"
//       className="w-full bg-white py-10 text-[#1C1C1C] sm:py-14"
//     >
//       <div className="mx-auto container px-6 sm:px-10 md:px-12">
//         {/* Top Header Row */}
//         <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
//           <div>
//             <span className="inline-block rounded-full border border-[#7B2D25]/35 bg-[#7B2D25]/5 px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#7B2D25] uppercase">
//               / FAQS
//             </span>

//             <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-4xl">
//               Frequently asked question
//             </h2>

//             <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#1C1C1C]/60">
//               Here&apos;s everything you need to know about our products,
//               industrial solutions, and support.
//             </p>
//           </div>

//           <a
//             href="#contact"
//             className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#7B2D25] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-md transition-colors hover:bg-[#63231d]"
//           >
//             View all
//           </a>
//         </div>

//         {/* 2-Column Accordion Grid */}
//         <div className="mt-10 grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
//           <div className="space-y-4">
//             {LEFT_FAQS.map((item, idx) => {
//               const key = `L-${idx}`;
//               return (
//                 <FaqCard
//                   key={item.q}
//                   item={item}
//                   isOpen={openKey === key}
//                   onToggle={() => toggle(key)}
//                 />
//               );
//             })}
//           </div>

//           <div className="space-y-4">
//             {RIGHT_FAQS.map((item, idx) => {
//               const key = `R-${idx}`;
//               return (
//                 <FaqCard
//                   key={item.q}
//                   item={item}
//                   isOpen={openKey === key}
//                   onToggle={() => toggle(key)}
//                 />
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
