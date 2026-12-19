"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function AboutHero() {
    const contentRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current,
                { opacity: 0, y: 24 },
                { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }
            );
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black">
            {/* Full-Bleed Background Image */}
            <Image
                src="/bgimage.jpeg"
                alt="Sundaram Electronics industrial manufacturing"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/40" />

            {/* Hero Content: Same positioning & typography as Homepage Hero, with About Us text */}
            <div
                ref={contentRef}
                className="absolute inset-x-5 bottom-10 z-10 max-w-2xl text-left sm:inset-x-auto sm:right-14 sm:bottom-24 md:right-24"
            >
                <div className="flex items-center justify-between gap-3 sm:justify-start sm:gap-5">
                    <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
                        About Us.
                        <br />
                        <span className="text-[#E06D61]">Sundaram Electronics.</span>
                    </h1>

                    <a
                        href="#about-story"
                        aria-label="Explore About Us"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold text-[#7B2D25] shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-[#7B2D25] hover:text-white sm:h-14 sm:w-14 sm:text-xl"
                    >
                        ↗
                    </a>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-white/90 sm:text-sm">
                    We are a leading Manufacturer &amp; Supplier of BLDC Ceiling Fans,
                    Industrial Switchgear &amp; Control Panels.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/65">
                    Precision Electrical &amp; Electronics Solutions — Sundaram
                    Electronics.
                </p>
            </div>
        </section>
    );
}
