"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const HEADING_LINES = ["Keeping", "Industries", "Powered and", "Businesses"];

export default function AboutHero() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            gsap.timeline({ defaults: { ease: "power3.out" } })
                .from("[data-hero-bg]", { opacity: 0, x: 60, duration: 1.2 })
                .from(
                    "[data-hero-line]",
                    { opacity: 0, y: 32, duration: 0.8, stagger: 0.1 },
                    0.1
                )
                .from("[data-hero-copy]", { opacity: 0, y: 20, duration: 0.7 }, 0.6);
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative flex min-h-[88svh] w-full items-start overflow-hidden bg-[linear-gradient(120deg,#F9ECE9_0%,#FDF9F8_35%,#F8F1EC_65%,#FBF3E2_100%)] pt-[84px] lg:items-center"
        >
            {/* Oversized watermark, bleeding off the right edge */}
            <p
                data-hero-bg
                className="pointer-events-none absolute -right-[2vw] bottom-6 select-none text-right text-[34vw] font-bold uppercase leading-[0.84] tracking-[-0.04em] whitespace-nowrap text-[#7B2D25]/[0.07] lg:top-[84px] lg:bottom-auto lg:text-[min(26.5vw,46svh)]"
            >
                Since
                <br />
                2001
            </p>

            <div className="relative z-10 w-full px-5 py-14 sm:px-12 lg:px-[12.5vw]">
                <h1 className="text-[clamp(2.25rem,5.2vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.045em] text-[#1C1C1C]">
                    {HEADING_LINES.map((line) => (
                        <span key={line} data-hero-line className="block">
                            {line}{" "}
                        </span>
                    ))}
                    <span data-hero-line className="block text-[#7B2D25]">
                        Moving.
                    </span>
                </h1>

                <p
                    data-hero-copy
                    className="mt-5 max-w-[600px] text-base leading-[1.7] text-[#1C1C1C]/80 sm:text-justify sm:text-[17px]"
                >
                    For nearly two decades, we have combined industry expertise,
                    long-term partnerships, and reliable after sales to support
                    businesses at every stage of their procurement journey.
                </p>
            </div>
        </section>
    );
}
