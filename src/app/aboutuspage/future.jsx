"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PARAGRAPHS = [
    "As technology advances and customer needs evolve, Sundaram Electricals continues to invest in ready stock of high-quality electrical products, stronger supply networks, and technical expertise to make procurement simpler, faster, and more reliable.",
    "We are expanding into new product categories and strengthening our sourcing capabilities to supply electrical products from international brands that meet our customers’ specific requirements.",
    "With a continued focus on innovation, trusted partnerships, and continuous improvement, we are committed to powering businesses today and supporting their growth tomorrow.",
];

export default function FutureSection() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                gsap.from("[data-future]", {
                    y: 24,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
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
            aria-labelledby="future-title"
            className="w-full bg-white px-5 pt-6 pb-16 text-[#1C1C1C] sm:px-12 lg:px-[8vw] lg:pt-8 lg:pb-28"
        >
            <div className="mx-auto max-w-[1100px]">
                <p
                    data-future
                    className="text-xs font-bold tracking-[0.14em] text-[#7B2D25] uppercase sm:text-sm"
                >
                    The Future
                </p>
                <h2
                    id="future-title"
                    data-future
                    className="mt-4 text-3xl leading-[1.2] font-bold tracking-tight sm:text-4xl lg:text-[44px]"
                >
                    Building for Tomorrow
                </h2>

                <div className="mt-6 max-w-[880px] space-y-5 lg:mt-8">
                    {PARAGRAPHS.map((text) => (
                        <p
                            key={text}
                            data-future
                            className="text-base leading-[1.75] text-[#1C1C1C]/80 sm:text-justify sm:text-lg"
                        >
                            {text}
                        </p>
                    ))}
                </div>
            </div>
        </section>
    );
}
