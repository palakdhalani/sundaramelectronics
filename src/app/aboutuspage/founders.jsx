"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FOUNDERS = [
    {
        id: "01",
        name: "Dhirendra G. Sanklecha",
        role: "Founder",
        image: "/founder-1.jpg",
        initials: "DS",
        tilt: "-rotate-3",
        accent: "from-[#F7EFEA] to-[#EDE1D8]",
        bio: "Leading Sundaram Electronics with a focus on precision manufacturing, long-term industrial partnerships, and dependable engineering quality.",
    },
    {
        id: "02",
        name: "Kamalkishor G Sanklecha",
        role: "Founder",
        image: "/founder-2.jpg",
        initials: "KS",
        tilt: "rotate-3",
        accent: "from-[#F3F0EB] to-[#E6E0D6]",
        bio: "Driving operational excellence, modern production systems, and continuous innovation across BLDC fans, switchgear, and control panels.",
    },
];

export default function FoundersSection() {
    const sectionRef = useRef(null);
    const cardRefs = useRef([]);
    const [flipped, setFlipped] = useState({});

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                cardRefs.current,
                { y: -36, opacity: 0, rotation: (i) => (i === 0 ? -8 : 8) },
                {
                    y: 0,
                    opacity: 1,
                    rotation: (i) => (i === 0 ? -3 : 3),
                    duration: 1.0,
                    stagger: 0.18,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        toggleActions: "restart none restart none",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const toggleFlip = (id) => {
        setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <section
            ref={sectionRef}
            className="w-full overflow-hidden bg-white px-5 py-16 sm:px-10 sm:py-24 lg:px-16"
        >
            <div className="mx-auto max-w-[1440px]">
                {/* Top Header */}
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#7B2D25] uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#7B2D25]" />
                            OUR LEADERSHIP
                        </p>
                        <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#1C1C1C] sm:text-5xl lg:text-6xl">
                            Meet the people
                            <br />
                            <span className="text-[#8C8C8C]">behind the work.</span>
                        </h2>
                    </div>

                    <p className="max-w-xs text-sm leading-relaxed text-[#5A5A5A]">
                        Shared vision, engineering discipline, and decades of commitment to
                        building reliable electrical solutions.
                    </p>
                </div>

                {/* Hanging String + 2 Founder Cards */}
                <div className="relative mt-16 sm:mt-20">
                    {/* Horizontal Hanging String */}
                    <div
                        className="pointer-events-none absolute top-0 right-0 left-0 h-px bg-[#1C1C1C]/15"
                        aria-hidden="true"
                    />

                    <div className="mx-auto grid max-w-3xl grid-cols-1 justify-items-center gap-12 pt-8 sm:grid-cols-2 sm:gap-10">
                        {FOUNDERS.map((founder, idx) => {
                            const isFlipped = !!flipped[founder.id];
                            return (
                                <div
                                    key={founder.id}
                                    ref={(el) => {
                                        cardRefs.current[idx] = el;
                                    }}
                                    className={`group relative w-full max-w-[300px] ${founder.tilt} transition-all duration-500 ease-out hover:-translate-y-2 hover:rotate-0`}
                                >
                                    {/* Hanging Clip */}
                                    <div
                                        className="absolute -top-9 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center"
                                        aria-hidden="true"
                                    >
                                        <div className="h-6 w-px bg-[#1C1C1C]/30" />
                                        <div className="h-3 w-7 rounded-sm border border-[#1C1C1C]/25 bg-white shadow-sm" />
                                    </div>

                                    {/* 3D Flip Card */}
                                    <button
                                        type="button"
                                        onClick={() => toggleFlip(founder.id)}
                                        aria-pressed={isFlipped}
                                        className="relative h-[380px] w-full cursor-pointer text-left [perspective:1200px]"
                                    >
                                        <div
                                            className={`relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
                                                isFlipped ? "[transform:rotateY(180deg)]" : ""
                                            }`}
                                        >
                                            {/* Front Face */}
                                            <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#1C1C1C]/10 bg-white p-5 shadow-md [backface-visibility:hidden]">
                                                {/* Portrait Area */}
                                                <div className="h-[220px] w-full overflow-hidden rounded-2xl bg-[#F3F0EB]">
                                                    <img
                                                        src={founder.image}
                                                        alt={founder.name}
                                                        className="h-full w-full object-cover object-top"
                                                    />
                                                </div>

                                                <div className="pt-3">
                                                    <h3 className="text-lg font-bold leading-snug text-[#1C1C1C]">
                                                        {founder.name}
                                                    </h3>
                                                    <p className="mt-0.5 text-xs font-medium text-[#7A7A7A]">
                                                        {founder.role}
                                                    </p>
                                                </div>

                                                <div className="mt-3 flex items-center justify-between border-t border-[#1C1C1C]/10 pt-3">
                                                    <span className="text-[10px] font-bold tracking-[0.16em] text-[#6A6A6A] uppercase">
                                                        VIEW PROFILE
                                                    </span>
                                                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1C1C] text-xs text-white transition-transform duration-300 group-hover:scale-110">
                                                        ↗
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Back Face (Iridescent Pastel ID Card) */}
                                            <div className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[#1C1C1C]/10 bg-gradient-to-br from-[#F9E6EA] via-[#EEF1FA] to-[#E6F4EC] p-5 text-[#1C1C1C] shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
                                                <div>
                                                    <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-[#6A6A6A] uppercase">
                                                        <span>PROFILE / {founder.id}</span>
                                                        <span>↻</span>
                                                    </div>

                                                    <div className="mt-3 flex items-center gap-3">
                                                        <img
                                                            src={founder.image}
                                                            alt={founder.name}
                                                            className="h-10 w-10 shrink-0 rounded-full object-cover object-top shadow-sm"
                                                        />
                                                        <div>
                                                            <h3 className="text-sm font-bold leading-tight text-[#1C1C1C]">
                                                                {founder.name}
                                                            </h3>
                                                            <p className="text-[11px] text-[#6A6A6A]">
                                                                {founder.role} • Gujarat, India
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <p className="mt-3 text-xs leading-relaxed text-[#3A3A3A]">
                                                        {founder.bio}
                                                    </p>

                                                    <div className="mt-3 border-t border-[#1C1C1C]/10 pt-2.5">
                                                        <p className="text-[9px] font-bold tracking-[0.14em] text-[#7A7A7A] uppercase">
                                                            KEY FOCUS
                                                        </p>
                                                        <p className="mt-1 text-xs font-semibold text-[#1C1C1C]">
                                                            BLDC Fans &amp; Switchgear
                                                        </p>
                                                        <p className="mt-0.5 text-xs font-semibold text-[#1C1C1C]">
                                                            Industrial Control Panels
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-end justify-between border-t border-[#1C1C1C]/10 pt-2.5">
                                                    <div>
                                                        <p className="text-[9px] font-bold tracking-[0.14em] text-[#7A7A7A] uppercase">
                                                            LET&apos;S CONNECT
                                                        </p>
                                                        <p className="text-[11px] font-semibold text-[#1C1C1C]">
                                                            sundaramelectronics.in
                                                        </p>
                                                    </div>
                                                    <div className="grid h-10 w-10 grid-cols-3 gap-0.5 rounded-md bg-white p-1 shadow-sm" aria-hidden="true">
                                                        <span className="bg-[#1C1C1C]" />
                                                        <span className="bg-transparent" />
                                                        <span className="bg-[#1C1C1C]" />
                                                        <span className="bg-transparent" />
                                                        <span className="bg-[#1C1C1C]" />
                                                        <span className="bg-transparent" />
                                                        <span className="bg-[#1C1C1C]" />
                                                        <span className="bg-[#1C1C1C]" />
                                                        <span className="bg-transparent" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
