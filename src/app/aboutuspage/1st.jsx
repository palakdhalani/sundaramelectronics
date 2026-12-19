"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HEADING_LINES = [
    "Growing with our customers.",
    "Evolving with their needs.",
];

export default function AboutSectionOne() {
    const sectionRef = useRef(null);
    const containerRef = useRef(null);
    const eyebrowRef = useRef(null);
    const lineRefs = useRef([]);
    const bottomBarRef = useRef(null);
    const contactBtnRef = useRef(null);
    const imageWrapRef = useRef(null);
    const imageRef = useRef(null);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 82%",
                    end: "bottom 20%",
                    toggleActions: "restart none restart none",
                },
            });

            // Animation 1: Container Reveal (clip-path + upward + opacity)
            tl.fromTo(
                containerRef.current,
                {
                    clipPath: "inset(6% 0% 6% 0% round 24px)",
                    y: 36,
                    opacity: 0,
                },
                {
                    clipPath: "inset(0% 0% 0% 0% round 24px)",
                    y: 0,
                    opacity: 1,
                    duration: 0.95,
                    ease: "power3.out",
                }
            );

            // Animation 4a: Eyebrow Reveal first
            tl.fromTo(
                eyebrowRef.current,
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
                "-=0.6"
            );

            // Animation 3: Heading Reveal (line-by-line stagger)
            tl.fromTo(
                lineRefs.current,
                { yPercent: 105, opacity: 0 },
                {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.85,
                    stagger: 0.12,
                    ease: "power4.out",
                },
                "-=0.4"
            );

            // Animation 2: Image Reveal (bottom-to-top clip-path + scale 1.12 -> 1)
            tl.fromTo(
                imageWrapRef.current,
                { clipPath: "inset(100% 0% 0% 0% round 24px)" },
                {
                    clipPath: "inset(0% 0% 0% 0% round 24px)",
                    duration: 1.1,
                    ease: "power3.inOut",
                },
                "-=0.9"
            );

            tl.fromTo(
                imageRef.current,
                { scale: 1.12 },
                { scale: 1, duration: 1.3, ease: "power3.out" },
                "<"
            );

            // Animation 4b: Bottom CTA & Explore bar
            tl.fromTo(
                bottomBarRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
                "-=0.65"
            );

            // Contact Us button: open/wipe from left side
            tl.fromTo(
                contactBtnRef.current,
                { clipPath: "inset(0% 100% 0% 0% round 9999px)" },
                {
                    clipPath: "inset(0% 0% 0% 0% round 9999px)",
                    duration: 0.75,
                    ease: "power3.out",
                },
                "-=0.45"
            );

            // Animation 5: Subtle Scroll-Linked Parallax on Image
            gsap.fromTo(
                imageRef.current,
                { yPercent: -4 },
                {
                    yPercent: 4,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="min-h-screen w-full bg-white p-3 sm:p-4 lg:h-screen"
        >
            <div
                ref={containerRef}
                className="mx-auto grid h-full w-full max-w-[1600px] grid-cols-1 gap-4 rounded-3xl bg-white p-4 sm:gap-6 sm:p-6 lg:grid-cols-2 lg:p-6"
            >
                {/* Left Content inside the White Container */}
                <div className="flex min-h-[480px] flex-col justify-between p-2 sm:p-4 lg:h-full lg:p-6">
                    {/* Top Bar: Brand + 2 minimal icon buttons */}
                    <div className="flex items-center justify-between">
                        <a
                            href="/"
                            className="flex items-center gap-2.5 text-sm font-bold tracking-[0.2em] text-[#1C1C1C] uppercase"
                        >
                            <img
                                src="/logo.png"
                                alt="Sundaram Electronics"
                                className="h-7 w-7 object-contain"
                            />
                            <span>SUNDARAM</span>
                        </a>

                        <div className="flex items-center gap-2">
                            <a
                                href="/#products"
                                aria-label="Products"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F3EF] text-[#1C1C1C] transition-colors hover:bg-[#7B2D25] hover:text-white"
                            >
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                                </svg>
                            </a>
                            <a
                                href="/#contact"
                                aria-label="Contact"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F3EF] text-[#1C1C1C] transition-colors hover:bg-[#7B2D25] hover:text-white"
                            >
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Center: Eyebrow + Centered Heading + Evolution Story */}
                    <div className="my-auto py-6 text-left">
                        <p
                            ref={eyebrowRef}
                            className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#7B2D25] uppercase sm:text-sm"
                        >
                            Evolution
                        </p>

                        <h1 className="text-2xl font-semibold leading-[1.14] tracking-tight text-[#1C1C1C] sm:text-4xl lg:text-[42px]">
                            {HEADING_LINES.map((line, idx) => (
                                <span key={line} className="block overflow-hidden pb-1">
                                    <span
                                        ref={(el) => {
                                            lineRefs.current[idx] = el;
                                        }}
                                        className="block"
                                    >
                                        {line}
                                    </span>
                                </span>
                            ))}
                        </h1>

                        <div className="mt-5 space-y-3 text-xs leading-relaxed text-[#4A4A4A] sm:text-sm">
                            <p>
                                As industries evolved, so did we. What began as an electrical products
                                business has steadily expanded into an integrated sourcing and
                                procurement company, strengthening capabilities, broadening product
                                categories, and building a presence across India to support changing
                                customer requirements.
                            </p>
                            <p>
                                Today, Sundaram Electricals is a trusted supply partner, offering a
                                wide range of products, technical expertise, digital solutions, and a
                                strong nationwide supply network to meet the diverse procurement needs
                                of electrical, industrial, commercial, residential infrastructure, and
                                other projects.
                            </p>
                            <p>
                                With a strong commitment to offering the best rates, quality products,
                                reliable service, and on-time delivery, we continue to meet changing
                                customer needs while supplying and powering industries across India and
                                the Gulf region.
                            </p>
                            <p>
                                Through our sister concern,{" "}
                                <a
                                    href="/tara-sales"
                                    className="font-bold text-[#7B2D25] underline underline-offset-4 transition-opacity hover:opacity-80"
                                >
                                    TARA SALES
                                </a>
                                , we are expanding our digital presence by offering quality products on
                                leading e-commerce platforms like Amazon and Flipkart, bringing
                                customers the convenience of online shopping, competitive prices, and
                                easy access to our products across India.
                            </p>
                        </div>
                    </div>

                    {/* Bottom Bar: Contact Pill + Explore All Products Thumbnail */}
                    <div
                        ref={bottomBarRef}
                        className="flex flex-wrap items-center justify-between gap-4"
                    >
                        <a
                            ref={contactBtnRef}
                            href="/#contact"
                            className="inline-flex items-center gap-3 rounded-full bg-[#1C1C1C] py-2 pr-5 pl-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#7B2D25] sm:text-sm"
                        >
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1C1C1C]">
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                                </svg>
                            </span>
                            <span>Contact Us Now</span>
                        </a>

                        <a
                            href="/#products"
                            className="group flex items-center gap-3 text-right"
                        >
                            <span className="text-xs font-medium leading-tight text-[#4A4A4A] transition-colors group-hover:text-[#7B2D25]">
                                Explore All
                                <br />
                                Our Products
                            </span>
                            <span className="h-11 w-11 overflow-hidden rounded-full border border-[#1C1C1C]/15">
                                <img
                                    src="/hero-electronics.jpg"
                                    alt="Explore products"
                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                            </span>
                        </a>
                    </div>
                </div>

                {/* Right Full-Height Image Card (50% width) */}
                <div
                    ref={imageWrapRef}
                    className="relative min-h-[420px] w-full overflow-hidden rounded-3xl bg-[#EAE6DF] lg:h-full"
                >
                    <img
                        ref={imageRef}
                        src="/hero-electronics.jpg"
                        alt="Sundaram Electronics manufacturing facility"
                        className="h-full w-full object-cover will-change-transform"
                    />

                    {/* Subtle top gradient for overlay readability */}
                    <div
                        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 to-transparent"
                        aria-hidden="true"
                    />

                    {/* Top Overlay: 2 Info Blocks + 2 Icon Buttons */}
                    <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-6 sm:p-8">
                        <div className="flex flex-wrap gap-6 text-xs font-medium leading-snug text-white/95 sm:gap-10 sm:text-sm">
                            <p>
                                Precision BLDC Fans &amp;
                                <br />
                                Industrial Switchgear
                            </p>
                            <p>
                                Automated Testing &amp;
                                <br />
                                ISO Quality Systems
                            </p>
                        </div>

                        {/* <div className="flex items-center gap-2">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/30 bg-white/15 text-white backdrop-blur-sm">
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </span>
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#1C1C1C] shadow-sm">
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7V16" />
                                </svg>
                            </span>
                        </div> */}
                    </div>

                </div>
            </div>
        </section>
    );
}
