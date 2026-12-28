"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { lines } from "../../lib/text";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FutureSection({ content }) {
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
                    {content.eyebrow}
                </p>
                <h2
                    id="future-title"
                    data-future
                    className="mt-4 text-3xl leading-[1.2] font-bold tracking-tight sm:text-4xl lg:text-[44px]"
                >
                    {content.heading}
                </h2>

                <div className="mt-6 max-w-[880px] space-y-5 lg:mt-8">
                    {lines(content.body).map((text) => (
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
