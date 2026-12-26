"use client";

import { useEffect, useRef, useState } from "react";

const CHAPTERS = [
    {
        id: "foundation",
        label: "Foundation",
        year: "2001",
        heading: ["Built on trust.", "Driven by relationships."],
        body: "Founded in 2001 by brothers Dhirendra Sanklecha and Kamalkishor Sanklecha, Sundaram Electricals began as an electrical products distributor with a simple belief: businesses deserve a sourcing partner they can rely on. That belief laid the foundation for a company built on integrity, long-term relationships, and consistent service.",
        Art: SwitchgearArt,
    },
    {
        id: "evolution",
        label: "Evolution",
        heading: ["Growing with our customers.", "Evolving with their needs."],
        body: "As industries evolved, so did Sundaram Electricals. What began as an electrical products business has steadily expanded into an integrated sourcing and procurement company, strengthening capabilities, broadening product categories, and building a presence across India to support changing customer requirements.",
        Art: SupplyArt,
    },
    {
        id: "today",
        label: "Today",
        heading: ["One connected ecosystem.", "Multiple ways to procure."],
        body: "Today, Sundaram Electricals brings together products, technical expertise, digital capabilities, and a nationwide fulfilment network to support procurement across electrical, industrial, commercial infrastructure, residential infrastructure, solar, and project requirements. Through digital solutions and an omnichannel approach, customers can choose the procurement experience that best suits their business.",
        Art: NetworkArt,
    },
    {
        id: "looking-ahead",
        label: "Looking Ahead",
        heading: ["Building for tomorrow.", "Guided by our values."],
        body: "While technology, industries, and customer expectations continue to evolve, our commitment remains unchanged. Guided by experienced leadership and strengthened by the next generation of professionals, Sundaram Electricals continues to invest in people, technology, and capabilities that support long-term, sustainable growth while remaining true to the values established over two decades ago.",
        Art: CatalogueArt,
    },
];

export default function StorySection() {
    const [active, setActive] = useState(CHAPTERS[0].id);
    const chapterRefs = useRef([]);

    // A chapter is active while it crosses a line 35% down the viewport.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: "-35% 0px -64% 0px" }
        );
        chapterRefs.current.forEach((el) => el && observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section
            aria-labelledby="story-title"
            className="w-full bg-white px-5 py-16 text-[#1C1C1C] sm:px-12 lg:px-[8vw] lg:py-24"
        >
            <div className="mx-auto max-w-[1320px] lg:grid lg:grid-cols-[minmax(240px,1fr)_minmax(0,1.75fr)] lg:gap-16">
                {/* Desktop: title + nav stick together. Mobile: only the nav sticks. */}
                <div className="contents lg:sticky lg:top-[132px] lg:block lg:self-start">
                    <h2
                        id="story-title"
                        className="text-3xl font-bold tracking-tight lg:text-4xl"
                    >
                        About Sundaram
                    </h2>
                    <span
                        aria-hidden="true"
                        className="mt-5 hidden h-0.5 w-16 bg-[#7B2D25] lg:block"
                    />

                    <nav
                        aria-label="Our story"
                        className="sticky top-[84px] z-20 -mx-5 mt-5 border-b border-[#1C1C1C]/10 bg-white px-5 sm:-mx-12 sm:px-12 lg:static lg:mx-0 lg:mt-8 lg:border-0 lg:px-0"
                    >
                        <ol className="flex justify-between gap-3 sm:justify-start sm:gap-8 lg:flex-col lg:gap-2">
                            {CHAPTERS.map(({ id, label }, index) => {
                                const isActive = active === id;
                                return (
                                    <li key={id}>
                                        <a
                                            href={`#${id}`}
                                            aria-current={isActive ? "true" : undefined}
                                            className={`flex items-baseline gap-5 border-b-2 py-3 text-[13px] whitespace-nowrap transition-colors duration-300 sm:text-base lg:border-0 lg:py-2 ${
                                                isActive
                                                    ? "border-[#7B2D25] font-bold text-[#7B2D25] lg:text-xl"
                                                    : "border-transparent text-[#1C1C1C]/60 hover:text-[#7B2D25] lg:text-lg"
                                            }`}
                                        >
                                            <span className="hidden text-xs font-bold tabular-nums lg:inline">
                                                0{index + 1}
                                            </span>
                                            {label}
                                        </a>
                                    </li>
                                );
                            })}
                        </ol>
                    </nav>
                </div>

                <div>
                    {CHAPTERS.map(({ id, label, year, heading, body, Art }, index) => (
                        <article
                            key={id}
                            id={id}
                            ref={(el) => {
                                chapterRefs.current[index] = el;
                            }}
                            className="relative scroll-mt-[130px] overflow-hidden border-b border-[#1C1C1C]/10 py-12 last:border-b-0 lg:flex lg:min-h-[48svh] lg:scroll-mt-[84px] lg:flex-col lg:justify-center lg:py-14 lg:first:min-h-0 lg:first:scroll-mt-[132px] lg:first:pt-0"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 320 220"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                className="pointer-events-none absolute top-1/2 right-0 w-[min(75%,420px)] -translate-y-1/2 text-[#7B2D25]/[0.13]"
                            >
                                <Art />
                            </svg>

                            <div className="relative max-w-[680px]">
                                <p className="text-xs font-bold tracking-[0.18em] text-[#7B2D25] uppercase">
                                    {label}
                                    {year && (
                                        <span className="text-[#1C1C1C]/60"> · {year}</span>
                                    )}
                                </p>
                                <h3 className="mt-4 text-[26px] leading-[1.2] font-bold tracking-tight sm:text-4xl">
                                    {heading[0]}
                                    <br />
                                    {heading[1]}
                                </h3>
                                <p className="mt-5 text-base leading-[1.75] text-[#1C1C1C]/80 sm:text-justify sm:text-[17px]">
                                    {body}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* Faint line drawings behind each chapter, all on a 320 x 220 canvas. */

function SwitchgearArt() {
    return (
        <>
            <rect x="20" y="20" width="80" height="96" rx="4" />
            <rect x="38" y="48" width="44" height="30" />
            <circle cx="32" cy="31" r="3" />
            <circle cx="88" cy="31" r="3" />
            <rect x="145" y="38" width="90" height="130" rx="4" />
            <rect x="174" y="62" width="30" height="56" />
            <path d="M189 72v32M155 168v16h16v-16M182 168v16h16v-16M209 168v16h16v-16" />
            <circle cx="284" cy="76" r="18" />
            <circle cx="284" cy="76" r="6" />
            <path d="M284 94v14l-9 7 18 10-18 10 9 7v14M268 156h32v10h-32z" />
            <path d="M100 60l45 24M235 76h31M235 140l33 20" strokeDasharray="4 5" />
            <path d="M10 208h300M10 203v10M310 203v10" />
        </>
    );
}

function SupplyArt() {
    return (
        <>
            <rect x="125" y="10" width="40" height="54" rx="3" />
            <path d="M133 24h24M133 36h24M133 48h24" />
            <path d="M225 48h34v26h-34zM259 56h14l9 10v8h-23" />
            <circle cx="237" cy="78" r="6" />
            <circle cx="270" cy="78" r="6" />
            <path d="M18 74l24-16 24 16v32H18zM34 106V88h16v18" />
            <circle cx="160" cy="122" r="14" />
            <path d="M148 64l10 44M173 115l52-38M66 92l81 26M174 126l92 26" />
            <circle cx="284" cy="146" r="11" />
            <path d="M266 180c0-24 36-24 36 0M10 204h300M10 199v10M310 199v10" />
        </>
    );
}

function NetworkArt() {
    return (
        <>
            <circle cx="180" cy="110" r="92" strokeDasharray="4 6" />
            <circle cx="180" cy="110" r="56" />
            <rect x="160" y="90" width="40" height="40" rx="6" />
            <path d="M184 97l-10 15h12l-10 13" />
            <path d="M160 100l-62-32M200 98l64-28M168 130l-34 56M194 130l36 52M180 90V22" />
            <g fill="currentColor">
                <circle cx="98" cy="68" r="6" />
                <circle cx="264" cy="70" r="6" />
                <circle cx="134" cy="186" r="6" />
                <circle cx="230" cy="182" r="6" />
                <circle cx="180" cy="20" r="6" />
            </g>
        </>
    );
}

function CatalogueArt() {
    return (
        <>
            <rect x="10" y="10" width="300" height="200" rx="8" />
            <path d="M10 36h300" />
            <circle cx="24" cy="23" r="3" />
            <circle cx="36" cy="23" r="3" />
            <circle cx="48" cy="23" r="3" />
            <rect x="75" y="48" width="170" height="18" rx="9" />
            {[24, 94, 164, 234].map((x) => (
                <path
                    key={x}
                    d={`M${x} 80h62v52h-62zM${x} 144h62v52h-62zM${x + 8} 122h30M${x + 8} 186h30`}
                />
            ))}
        </>
    );
}
