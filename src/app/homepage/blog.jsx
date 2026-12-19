// import Image from "next/image";

// const FEATURED_POST = {
//   title: "Why BLDC Ceiling Fans Cut Energy Costs by Up to 65%",
//   excerpt:
//     "Discover how brushless DC motor technology delivers high-torque airflow, silent operation, and long-term power savings for modern spaces.",
//   author: "Sudaram Engineering",
//   category: "BLDC Tech",
//   image: "/bldc_20250423172735133.jpeg",
// };

// const SIDE_POSTS = [
//   {
//     title: "Selecting Industrial Switchgear for High-Load Plants",
//     author: "Sudaram Team",
//     category: "Industrial",
//     image: "/hero-electronics.jpg",
//   },
//   {
//     title: "Designing Decorative Fans for Modern Interiors",
//     author: "Design Desk",
//     category: "Architecture",
//     image: "/celing decorative fans.jpeg",
//   },
//   {
//     title: "100% Copper Winding: Durability in Heavy-Duty Fans",
//     author: "Quality Lab",
//     category: "Engineering",
//     image: "/standard celing fans.jpeg",
//   },
//   {
//     title: "Silent Double Ball Bearing Performance for Luxury Spaces",
//     author: "Sudaram R&D",
//     category: "Premium",
//     image: "/premuim celing fans.png",
//   },
// ];

// export default function Blog() {
//   return (
//     <section
//       id="articles"
//       aria-label="Our Recent Blog Entries"
//       className="w-full bg-[#fff] py-10 text-[#1C1C1C] sm:py-14"
//     >
//       <div className="mx-auto container px-6 sm:px-10 md:px-12">
//         {/* Top Header Row */}
//         <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
//           <div>
//             <h2 className="text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-4xl">
//               Our Recent Blog Entries
//             </h2>
//             <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#1C1C1C]/65">
//               From cutting-edge BLDC motor technology to practical industrial
//               electrical guides, our blog is designed to inform.
//             </p>
//           </div>

//           <a
//             href="#contact"
//             className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#7B2D25] px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#63231d]"
//           >
//             View All
//           </a>
//         </div>

//         {/* 2-Column Editorial Split */}
//         <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
//           {/* Left Column: Featured Post */}
//           <article className="group flex flex-col lg:col-span-6">
//             <a href="#contact" className="block">
//               <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F8F7F4]">
//                 <Image
//                   src={FEATURED_POST.image}
//                   alt={FEATURED_POST.title}
//                   fill
//                   sizes="(max-width: 1024px) 100vw, 50vw"
//                   className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
//                 />
//               </div>

//               <h3 className="mt-5 text-xl font-extrabold leading-snug tracking-tight text-[#1C1C1C] transition-colors group-hover:text-[#7B2D25] sm:text-2xl">
//                 {FEATURED_POST.title}
//               </h3>

//               <p className="mt-2.5 text-sm leading-relaxed text-[#1C1C1C]/65">
//                 {FEATURED_POST.excerpt}
//               </p>

//               <div className="mt-5 flex items-center justify-between text-xs font-semibold text-[#1C1C1C]/70">
//                 <span>By {FEATURED_POST.author}</span>
//                 <span className="text-[#7B2D25]">{FEATURED_POST.category}</span>
//               </div>
//             </a>
//           </article>

//           {/* Right Column: 3 Stacked Horizontal Posts */}
//           <div className="flex flex-col justify-start divide-y divide-[#1C1C1C]/10 lg:col-span-6">
//             {SIDE_POSTS.map((post, idx) => (
//               <article
//                 key={post.title}
//                 className={`group ${idx === 0 ? "pb-3" : idx === SIDE_POSTS.length - 1 ? "pt-3" : "py-3"}`}
//               >
//                 <a
//                   href="#contact"
//                   className="flex items-center gap-5"
//                 >
//                   <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F8F7F4] sm:h-28 sm:w-36">
//                     <Image
//                       src={post.image}
//                       alt={post.title}
//                       fill
//                       sizes="144px"
//                       className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
//                     />
//                   </div>

//                   <div className="flex flex-1 flex-col justify-between">
//                     <h3 className="text-base font-bold leading-snug text-[#1C1C1C] transition-colors group-hover:text-[#7B2D25] sm:text-lg">
//                       {post.title}
//                     </h3>

//                     <div className="mt-4 flex items-center justify-between text-xs font-semibold text-[#1C1C1C]/65">
//                       <span>By {post.author}</span>
//                       <span className="text-[#7B2D25]">{post.category}</span>
//                     </div>
//                   </div>
//                 </a>
//               </article>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
