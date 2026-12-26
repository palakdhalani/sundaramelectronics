"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Text wrapped in [brackets] is a key phrase; the highlight visits them in turn.
const MISSION =
    "To provide high-quality electrical products and [one-stop solutions] that ensure customer satisfaction by continuously improving our product range, [enhancing after sales], and [simplifying the procurement] process, while ensuring [competitive pricing], [timely delivery], and reliable support.";

// Splitting on a captured group puts the key phrases at the odd indexes.
const MISSION_PARTS = MISSION.split(/\[(.+?)\]/);
const PHRASE_COUNT = Math.floor(MISSION_PARTS.length / 2);
const HIGHLIGHT_MS = 1100;

const CARD =
    "relative rounded-3xl bg-white px-6 py-10 text-center shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1.5 sm:px-11";
const LABEL =
    "text-sm font-bold tracking-[0.14em] text-[#7B2D25] uppercase sm:text-base";

export default function OurMissionSection() {
    const sectionRef = useRef(null);
    const [active, setActive] = useState(-1);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const timer = setInterval(
            () => setActive((current) => (current + 1) % PHRASE_COUNT),
            HIGHLIGHT_MS
        );
        return () => clearInterval(timer);
    }, []);

    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                gsap.from("[data-mission-card]", {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.15,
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
            aria-label="Our commitment and mission"
            className="relative w-full overflow-hidden bg-[linear-gradient(110deg,#4A1711_0%,#7B2D25_55%,#A8463A_100%)] px-5 py-24 text-[#1C1C1C] sm:px-12 lg:px-[8vw] lg:py-32"
        >
            {/* SE lettermark watermark, traced from /logo.png (same coordinates) */}
            <svg
                aria-hidden="true"
                viewBox="221 219 177 274"
                fill="#fff"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
            >
                <path
                    fillOpacity="0.17"
                    d="M262 219H360L398 249V309H322V262H299V326H355L398 357V461L390 463V458H364V422H390V400H364V373H390V350H329V475H374L352 493H264L221 458V401H295V444H319V387H268L223 352V249Z"
                />
            </svg>

            <div className="relative mx-auto grid max-w-[1240px] gap-6 lg:grid-cols-2">
                <div data-mission-card className="h-full">
                    <div className={`${CARD} flex h-full flex-col`}>
                        <h2 className={LABEL}>Our Commitment</h2>
                        <p className="my-auto pt-6 text-2xl lg:pt-0 lg:pb-4 leading-[1.35] font-bold tracking-tight sm:text-[28px]">
                            Local Expertise, Lasting Partnerships{" "}
                            <span className="block text-[#A8382C]">
                                Delivering Assurance You Can Rely On
                            </span>
                        </p>
                    </div>
                </div>

                <div data-mission-card className="h-full">
                    <div className={`${CARD} h-full`}>
                        <span
                            aria-hidden="true"
                            className="absolute top-7 left-5 font-serif text-7xl leading-none text-[#7B2D25]/15 select-none"
                        >
                            “
                        </span>
                        <h2 className={LABEL}>Our Mission</h2>
                        <p className="mt-6 text-left text-base leading-[1.85] text-[#1C1C1C]/80 sm:text-justify sm:text-[17px]">
                            {MISSION_PARTS.map((part, index) =>
                                index % 2 === 0 ? (
                                    part
                                ) : (
                                    <strong
                                        key={part}
                                        data-phrase
                                        className={`rounded-[5px] -mx-0.5 box-decoration-clone px-0.5 py-0.5 font-bold transition-colors duration-300 ${
                                            (index - 1) / 2 === active
                                                ? "bg-[#A8382C] text-white"
                                                : "text-[#A8382C]"
                                        }`}
                                    >
                                        {part}
                                    </strong>
                                )
                            )}
                        </p>
                        <span
                            aria-hidden="true"
                            className="absolute right-5 bottom-0 h-12 font-serif text-7xl leading-none text-[#7B2D25]/15 select-none"
                        >
                            ”
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
