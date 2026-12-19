"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
    {
        num: "01",
        year: "VISION",
        title: "Smarter & Faster Procurement",
        desc: "As industries grow and technology advances, the need for smarter, faster, and more reliable procurement solutions continues to evolve. At Sundaram Electricals, we are committed to staying ahead of these changes and creating greater value for our customers.",
        side: "left",
        tilt: "-rotate-3",
        bg: "bg-[#FBECE6]",
        accent: "text-[#7B2D25]",
        pin: "bg-[#7B2D25]",
    },
    {
        num: "02",
        year: "INFRASTRUCTURE",
        title: "Ready Stock & Digital Capabilities",
        desc: "Our vision for the future is driven by continuous investment in ready stock availability of quality products, advanced digital capabilities, stronger supply and delivery infrastructure, enhanced technical expertise, and an expanding market presence.",
        side: "right",
        tilt: "rotate-3",
        bg: "bg-[#EAF0FA]",
        accent: "text-[#2B4C7E]",
        pin: "bg-[#2B4C7E]",
    },
    {
        num: "03",
        year: "EFFICIENCY",
        title: "Right Place, Right Time",
        desc: "We aim to make procurement simpler, faster, and more cost-effective by ensuring the right products are available at the best rates, at the right place, and at the right time.",
        side: "left",
        tilt: "-rotate-2",
        bg: "bg-[#F3EAF8]",
        accent: "text-[#6B3A82]",
        pin: "bg-[#6B3A82]",
    },
    {
        num: "04",
        year: "EXCELLENCE",
        title: "Innovation & Lasting Partnerships",
        desc: "As we look ahead, our focus remains on embracing innovation, building lasting partnerships, expanding our reach, and setting higher standards in customer service and supply excellence.",
        side: "right",
        tilt: "rotate-2",
        bg: "bg-[#E8F5EE]",
        accent: "text-[#236B48]",
        pin: "bg-[#236B48]",
    },
];

export default function JourneySection() {
    const sectionRef = useRef(null);
    const pathRef = useRef(null);
    const cardRefs = useRef([]);
    const pinRefs = useRef([]);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            // 1. Scroll-scrubbed SVG dashed path draw
            if (pathRef.current) {
                const length = pathRef.current.getTotalLength();
                gsap.set(pathRef.current, {
                    strokeDasharray: `${length}`,
                    strokeDashoffset: length,
                });

                gsap.to(pathRef.current, {
                    strokeDashoffset: 0,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 65%",
                        end: "bottom 75%",
                        scrub: 1.2,
                    },
                });
            }

            // 2. Each pinned note pops & swings in on scroll + pushpin drops onto the board
            cardRefs.current.forEach((card, i) => {
                if (!card) return;
                const isLeft = MILESTONES[i].side === "left";
                const pin = pinRefs.current[i];

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: card,
                        start: "top 82%",
                        toggleActions: "restart none restart none",
                    },
                });

                tl.fromTo(
                    card,
                    {
                        opacity: 0,
                        y: 60,
                        x: isLeft ? -40 : 40,
                        rotation: isLeft ? -10 : 10,
                        scale: 0.9,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        x: 0,
                        rotation: isLeft ? -2.5 : 2.5,
                        scale: 1,
                        duration: 0.85,
                        ease: "back.out(1.4)",
                    }
                );

                if (pin) {
                    tl.fromTo(
                        pin,
                        { y: -24, scale: 1.5, opacity: 0 },
                        {
                            y: 0,
                            scale: 1,
                            opacity: 1,
                            duration: 0.45,
                            ease: "bounce.out",
                        },
                        "-=0.45"
                    );
                }

                // 3. Subtle differential scroll parallax
                gsap.to(card, {
                    y: isLeft ? -18 : 18,
                    ease: "none",
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden bg-white px-5 py-16 sm:px-10 sm:py-24 lg:px-16"
            style={{
                backgroundImage:
                    "repeating-linear-gradient(to bottom, transparent, transparent 39px, rgba(28,28,28,0.045) 39px, rgba(28,28,28,0.045) 40px)",
            }}
        >
            <div className="relative mx-auto max-w-4xl">
                {/* Header */}
                <div className="mb-16 text-center sm:mb-24">
                    <p className="mb-3 text-xs font-bold tracking-[0.24em] text-[#7B2D25] uppercase">
                        THE FUTURE OF SUNDARAM ELECTRICALS
                    </p>
                    <h2 className="text-4xl font-bold leading-[1.08] tracking-tight text-[#1C1C1C] sm:text-5xl lg:text-6xl">
                        Building Today.
                        <br />
                        <span className="text-[#7B2D25]">Ready for Tomorrow.</span>
                    </h2>
                </div>

                {/* Curved SVG Connector Path (Desktop) */}
                <svg
                    className="pointer-events-none absolute top-44 left-1/2 hidden h-[calc(100%-180px)] w-full max-w-3xl -translate-x-1/2 md:block"
                    viewBox="0 0 600 1200"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                >
                    <path
                        ref={pathRef}
                        d="M 160 60 C 420 140, 480 240, 440 310 C 390 390, 140 430, 160 560 C 180 680, 460 720, 440 840 C 420 960, 160 1000, 170 1120"
                        stroke="#1C1C1C"
                        strokeOpacity="0.22"
                        strokeWidth="2.5"
                        strokeDasharray="8 8"
                        strokeLinecap="round"
                    />
                </svg>

                {/* Zigzag Pinned Cards */}
                <div className="relative z-10 flex flex-col gap-14 sm:gap-16">
                    {MILESTONES.map((item, idx) => {
                        const isLeft = item.side === "left";
                        return (
                            <div
                                key={item.num}
                                className={`flex w-full justify-center ${
                                    isLeft ? "md:justify-start" : "md:justify-end"
                                }`}
                            >
                                <div
                                    ref={(el) => {
                                        cardRefs.current[idx] = el;
                                    }}
                                    className={`relative w-full max-w-[340px] rounded-3xl bg-white p-3 shadow-[0_18px_40px_-15px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:z-20 hover:scale-[1.03] sm:max-w-[360px] ${item.tilt}`}
                                >
                                    {/* 3D Pushpin */}
                                    <div
                                        ref={(el) => {
                                            pinRefs.current[idx] = el;
                                        }}
                                        className="absolute -top-3 left-1/2 z-20 -translate-x-1/2"
                                        aria-hidden="true"
                                    >
                                        <div
                                            className={`h-6 w-6 rounded-full ${item.pin} shadow-[0_6px_12px_rgba(0,0,0,0.28)] ring-4 ring-white/80`}
                                        />
                                    </div>

                                    {/* Inner Tinted Note */}
                                    <div className={`rounded-2xl ${item.bg} p-6 pt-7`}>
                                        <div className="flex items-center justify-between">
                                            <span
                                                className={`text-xl font-bold tracking-tight ${item.accent}`}
                                            >
                                                {item.num}
                                            </span>
                                            <span className="rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold tracking-wider text-[#1C1C1C] uppercase">
                                                {item.year}
                                            </span>
                                        </div>

                                        <h3 className="mt-3 text-xl font-bold text-[#1C1C1C]">
                                            {item.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
