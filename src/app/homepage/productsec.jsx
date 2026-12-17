// import Image from "next/image";

// function ArrowBadge({ dark = false }) {
//   return (
//     <span
//       aria-hidden="true"
//       className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-sm transition-transform duration-300 group-hover:translate-x-0.5 ${
//         dark ? "bg-white text-[#7B2D25]" : "bg-white text-[#1C1C1C]"
//       }`}
//     >
//       →
//     </span>
//   );
// }

// export default function ProductSec() {
//   return (
//     <section
//       id="product-categories"
//       aria-label="Product Categories"
//       className="w-full bg-white py-10 text-[#1C1C1C] sm:py-14"
//     >
//       <div className="mx-auto container px-6 sm:px-10 md:px-12">
//         <h2 className="text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
//           Find Your Solution
//         </h2>

//         {/* 3-Column Bento Grid */}
//         <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
//           {/* Column 1: Tall Featured Card (#7B2D25) */}
//           <a
//             href="#products"
//             className="group relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-3xl bg-[#7B2D25] p-7 text-white transition-transform duration-300 hover:-translate-y-1 sm:min-h-[620px]"
//           >
//             <div className="relative z-10 flex items-center justify-between gap-3">
//               <span className="text-2xl font-bold tracking-tight">
//                 Control Panels
//               </span>
//               <ArrowBadge dark />
//             </div>

//             <div className="relative mt-6 h-80 w-full flex-1 overflow-hidden rounded-2xl sm:h-[450px]">
//               <Image
//                 src="/hero-electronics.jpg"
//                 alt="Industrial Control Panels"
//                 fill
//                 sizes="(max-width: 768px) 100vw, 33vw"
//                 className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
//               />
//             </div>
//           </a>

//           {/* Column 2: Tall Light Card */}
//           <a
//             href="#products"
//             className="group relative flex min-h-[520px] flex-col justify-between overflow-hidden rounded-3xl bg-[#F8F7F4] p-7 text-[#1C1C1C] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[620px]"
//           >
//             <div className="relative z-10 flex items-center justify-between gap-3">
//               <span className="text-2xl font-bold tracking-tight">
//                 Switchgear
//               </span>
//               <ArrowBadge />
//             </div>

//             <div className="relative mt-6 h-80 w-full flex-1 overflow-hidden rounded-2xl sm:h-[450px]">
//               <Image
//                 src="/hero-electronics.jpg"
//                 alt="Industrial Switchgear"
//                 fill
//                 sizes="(max-width: 768px) 100vw, 33vw"
//                 className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
//               />
//             </div>
//           </a>

//           {/* Column 3: 2 Stacked Half-Height Cards */}
//           <div className="flex flex-col gap-5">
//             <a
//               href="#products"
//               className="group relative flex min-h-[250px] flex-1 flex-col justify-between overflow-hidden rounded-3xl bg-[#F8F7F4] p-7 text-[#1C1C1C] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[300px]"
//             >
//               <div className="relative z-10 flex items-center justify-between gap-3">
//                 <span className="text-2xl font-bold tracking-tight">
//                   Smart Sensors
//                 </span>
//                 <ArrowBadge />
//               </div>

//               <div className="relative mt-5 h-44 w-full flex-1 overflow-hidden rounded-2xl sm:h-52">
//                 <Image
//                   src="/hero-electronics.jpg"
//                   alt="Smart Industrial Sensors"
//                   fill
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                   className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
//                 />
//               </div>
//             </a>

//             <a
//               href="#products"
//               className="group relative flex min-h-[250px] flex-1 flex-col justify-between overflow-hidden rounded-3xl bg-[#F8F7F4] p-7 text-[#1C1C1C] transition-transform duration-300 hover:-translate-y-1 sm:min-h-[300px]"
//             >
//               <div className="relative z-10 flex items-center justify-between gap-3">
//                 <span className="text-2xl font-bold tracking-tight">
//                   Accessories
//                 </span>
//                 <ArrowBadge />
//               </div>

//               <div className="relative mt-5 h-44 w-full flex-1 overflow-hidden rounded-2xl sm:h-52">
//                 <Image
//                   src="/hero-electronics.jpg"
//                   alt="Electrical Accessories"
//                   fill
//                   sizes="(max-width: 768px) 100vw, 33vw"
//                   className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
//                 />
//               </div>
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
