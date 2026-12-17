// "use client";

// import { useState } from "react";
// import Image from "next/image";

// const FAN_CARDS = [
//   {
//     name: "BLDC",
//     series: "2026 SERIES",
//     image: "/bldc_20250423172735133.jpeg",
//     accent: "bg-[#7B2D25]",
//     specs: {
//       motor: {
//         label: "MOTOR",
//         rows: [
//           { k: "TYPE", v: "Brushless DC (BLDC)" },
//           { k: "POWER", v: "28W Energy Saver" },
//           { k: "RPM", v: "370 RPM High Torque" },
//         ],
//       },
//       airflow: {
//         label: "AIRFLOW",
//         rows: [
//           { k: "SWEEP", v: "1200 mm (48 inch)" },
//           { k: "AIR DELIVERY", v: "230 CMM" },
//           { k: "NOISE", v: "Whisper Quiet" },
//         ],
//       },
//       warranty: {
//         label: "WARRANTY",
//         rows: [
//           { k: "MOTOR", v: "5 Years Onsite" },
//           { k: "PCB", v: "2 Years Replacement" },
//           { k: "REMOTE", v: "RF Smart Control" },
//         ],
//       },
//     },
//   },
//   {
//     name: "DECORATIVE",
//     series: "2026 SERIES",
//     image: "/celing decorative fans.jpeg",
//     accent: "bg-[#963B31]",
//     specs: {
//       motor: {
//         label: "MOTOR",
//         rows: [
//           { k: "TYPE", v: "100% Copper Winding" },
//           { k: "POWER", v: "52W High Efficiency" },
//           { k: "RPM", v: "390 RPM" },
//         ],
//       },
//       airflow: {
//         label: "AIRFLOW",
//         rows: [
//           { k: "SWEEP", v: "1200 mm (48 inch)" },
//           { k: "AIR DELIVERY", v: "225 CMM" },
//           { k: "BLADES", v: "Aerodynamic Finish" },
//         ],
//       },
//       warranty: {
//         label: "WARRANTY",
//         rows: [
//           { k: "MOTOR", v: "3 Years Onsite" },
//           { k: "FINISH", v: "Anti-Dust Coating" },
//           { k: "BODY", v: "Die-Cast Aluminum" },
//         ],
//       },
//     },
//   },
//   {
//     name: "PREMIUM",
//     series: "2026 SERIES",
//     image: "/premuim celing fans.png",
//     accent: "bg-[#5E211B]",
//     specs: {
//       motor: {
//         label: "MOTOR",
//         rows: [
//           { k: "TYPE", v: "Double Ball Bearing" },
//           { k: "POWER", v: "32W Ultra Silent" },
//           { k: "RPM", v: "380 RPM" },
//         ],
//       },
//       airflow: {
//         label: "AIRFLOW",
//         rows: [
//           { k: "SWEEP", v: "1200 mm (48 inch)" },
//           { k: "AIR DELIVERY", v: "240 CMM" },
//           { k: "BLADES", v: "3-Blade Sculpted" },
//         ],
//       },
//       warranty: {
//         label: "WARRANTY",
//         rows: [
//           { k: "MOTOR", v: "5 Years Onsite" },
//           { k: "BUILD", v: "Rust-Proof Alloy" },
//           { k: "CONTROL", v: "5-Speed / Remote" },
//         ],
//       },
//     },
//   },
//   {
//     name: "STANDARD",
//     series: "2026 SERIES",
//     image: "/standard celing fans.jpeg",
//     accent: "bg-[#8A352C]",
//     specs: {
//       motor: {
//         label: "MOTOR",
//         rows: [
//           { k: "TYPE", v: "Heavy-Duty Induction" },
//           { k: "POWER", v: "50W / 70W" },
//           { k: "RPM", v: "400 RPM High Speed" },
//         ],
//       },
//       airflow: {
//         label: "AIRFLOW",
//         rows: [
//           { k: "SWEEP", v: "1200 mm (48 inch)" },
//           { k: "AIR DELIVERY", v: "235 CMM" },
//           { k: "COVERAGE", v: "Wide Room Throw" },
//         ],
//       },
//       warranty: {
//         label: "WARRANTY",
//         rows: [
//           { k: "MOTOR", v: "2 Years Onsite" },
//           { k: "BEARING", v: "Pre-Lubricated" },
//           { k: "GRADE", v: "ISI Certified" },
//         ],
//       },
//     },
//   },
// ];

// const TAB_KEYS = ["motor", "airflow", "warranty"];

// export default function FourthSection() {
//   const [activeTabs, setActiveTabs] = useState([
//     "motor",
//     "motor",
//     "motor",
//     "motor",
//   ]);

//   const setCardTab = (cardIdx, tabKey) => {
//     setActiveTabs((prev) => prev.map((t, i) => (i === cardIdx ? tabKey : t)));
//   };

//   return (
//     <section
//       id="blog"
//       aria-label="Fan Collection"
//       className="w-full bg-[#fff] py-10 text-[#1C1C1C] sm:py-14"
//     >
//       <div className="mx-auto  px-6 sm:px-10 md:px-12">
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {FAN_CARDS.map((fan, idx) => {
//             const currentTabKey = activeTabs[idx];
//             const currentSpec = fan.specs[currentTabKey];

//             return (
//               <div
//                 key={fan.name}
//                 className="flex flex-col overflow-hidden rounded-3xl border border-[#1C1C1C]/10 bg-white shadow-md transition-transform duration-300 hover:-translate-y-1"
//               >
//                 {/* Top Curved Colored Header + Fan Image */}
//                 <div className="relative overflow-hidden bg-white pt-4">
//                   <div
//                     className={`relative mx-auto h-64 w-[115%] -translate-x-[6.5%] rounded-b-[55%] px-8 pt-6 pb-8 text-white ${fan.accent}`}
//                   >
//                     <div className="relative mx-auto h-36 w-full overflow-hidden rounded-2xl bg-white/95 p-2 shadow-sm">
//                       <Image
//                         src={fan.image}
//                         alt={`${fan.name} Ceiling Fan`}
//                         fill
//                         sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
//                         className="object-contain object-center p-1"
//                       />
//                     </div>

//                     <div className="mt-4 flex items-end justify-between">
//                       <div>
//                         <p className="text-xl font-black tracking-wide uppercase">
//                           {fan.name}
//                         </p>
//                         <p className="text-[11px] font-semibold tracking-widest text-white/75 uppercase">
//                           {fan.series}
//                         </p>
//                       </div>
//                       <a
//                         href="#contact"
//                         aria-label={`Inquire about ${fan.name} Fan`}
//                         className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-[#7B2D25] shadow transition-transform hover:scale-105"
//                       >
//                         →
//                       </a>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Bottom MORE INFORMATION */}
//                 <div className="flex flex-1 flex-col p-6">
//                   <p className="text-[11px] font-bold tracking-[0.16em] text-[#1C1C1C]/70 uppercase">
//                     More Information
//                   </p>

//                   {/* 3 Spec Icon Tabs */}
//                   <div className="mt-3 flex items-center gap-2.5">
//                     {TAB_KEYS.map((tabKey) => {
//                       const isTabActive = currentTabKey === tabKey;
//                       return (
//                         <button
//                           key={tabKey}
//                           type="button"
//                           onClick={() => setCardTab(idx, tabKey)}
//                           className={`rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase transition-colors ${
//                             isTabActive
//                               ? `${fan.accent} text-white`
//                               : "border border-[#1C1C1C]/15 bg-[#F8F7F4] text-[#1C1C1C]/70 hover:border-[#7B2D25]/40"
//                           }`}
//                         >
//                           {tabKey}
//                         </button>
//                       );
//                     })}
//                   </div>

//                   {/* Active Spec Details */}
//                   <p className="mt-5 text-xs font-extrabold tracking-widest text-[#7B2D25] uppercase">
//                     {currentSpec.label}
//                   </p>

//                   <div className="mt-3 space-y-2.5">
//                     {currentSpec.rows.map((row) => (
//                       <div key={row.k}>
//                         <p className="text-[10px] font-bold tracking-wider text-[#1C1C1C]/45 uppercase">
//                           {row.k}
//                         </p>
//                         <p className="text-xs font-semibold text-[#1C1C1C]">
//                           {row.v}
//                         </p>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
