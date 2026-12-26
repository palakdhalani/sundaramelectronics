"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FOUNDERS = [
    {
        name: "Dhirendra G. Sanklecha",
        role: "Founder",
        image: "/founder-1.jpg",
        bio: "Leading Sundaram Electronics with a focus on precision manufacturing, long-term industrial partnerships, and dependable engineering quality.",
    },
    {
        name: "Kamalkishor G Sanklecha",
        role: "Founder",
        image: "/founder-2.jpg",
        bio: "Driving operational excellence, modern production systems, and continuous innovation across BLDC fans, switchgear, and control panels.",
    },
];

export default function FoundersSection() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                gsap.from("[data-founder]", {
                    y: 32,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: "[data-founder-grid]",
                        start: "top 85%",
                        once: true,
                    },
                });
            },
            sectionRef
        );

        return () => mm.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            aria-labelledby="founders-title"
            className="w-full bg-[#FBF6F4] px-5 py-16 text-[#1C1C1C] sm:px-12 lg:px-[8vw] lg:py-24"
        >
            <div className="mx-auto max-w-[1320px]">
                <p className="text-xs font-bold tracking-[0.14em] text-[#7B2D25] uppercase sm:text-sm">
                    Our Team
                </p>
                <h2
                    id="founders-title"
                    className="scroll-mt-36 mt-4 max-w-3xl text-3xl leading-[1.2] font-bold tracking-tight sm:text-4xl lg:text-[42px]"
                >
                    Leading with insight, integrity, and foresight
                </h2>

                <div className="mt-10 border-b border-[#1C1C1C]/10">
                    <h3 className="-mb-px inline-block border-b-2 border-[#7B2D25] px-1 pb-3 text-base font-bold text-[#7B2D25]">
                        Founders
                    </h3>
                </div>

                <div data-founder-grid className="mt-8 grid gap-5 lg:grid-cols-2">
                    {FOUNDERS.map(({ name, role, image, bio }) => (
                        <article
                            key={name}
                            data-founder
                            className="flex flex-col items-start gap-5 rounded-2xl bg-white p-6 sm:flex-row sm:items-center sm:p-7"
                        >
                            {/* Portraits are cropped in to the face */}
                            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full bg-[#F3F0EB]">
                                <Image
                                    src={image}
                                    alt={name}
                                    fill
                                    sizes="170px"
                                    className="origin-[52%_18%] scale-150 object-cover object-top"
                                />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold">{name}</h4>
                                <p className="mt-1 text-[15px] text-[#1C1C1C]/70">{role}</p>
                                <p className="mt-3 text-sm leading-relaxed text-[#1C1C1C]/75">
                                    {bio}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
