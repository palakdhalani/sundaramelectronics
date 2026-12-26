"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
    {
        id: "vision",
        label: "Vision",
        title: "Smarter & Faster Procurement",
        desc: "As industries grow and technology advances, the need for smarter, faster, and more reliable procurement solutions continues to evolve. At Sundaram Electricals, we are committed to staying ahead of these changes and creating greater value for our customers.",
        Art: GrowthArt,
    },
    {
        id: "infrastructure",
        label: "Infrastructure",
        title: "Ready Stock & Digital Capabilities",
        desc: "Our vision for the future is driven by continuous investment in ready stock availability of quality products, advanced digital capabilities, stronger supply and delivery infrastructure, enhanced technical expertise, and an expanding market presence.",
        Art: WarehouseArt,
    },
    {
        id: "efficiency",
        label: "Efficiency",
        title: "Right Place, Right Time",
        desc: "We aim to make procurement simpler, faster, and more cost-effective by ensuring the right products are available at the best rates, at the right place, and at the right time.",
        Art: OnTimeArt,
    },
    {
        id: "excellence",
        label: "Excellence",
        title: "Innovation & Lasting Partnerships",
        desc: "As we look ahead, our focus remains on embracing innovation, building lasting partnerships, expanding our reach, and setting higher standards in customer service and supply excellence.",
        Art: AwardArt,
    },
];

const LAST = MILESTONES.length - 1;
// Timeline beats, in timeline seconds: the truck drives in from off-screen,
// visits every milestone (one second apart), pauses, then drives off-screen.
const ENTER = 0.7;
const PAUSE = 0.2;
const EXIT = 0.9;
const TOTAL = ENTER + LAST + PAUSE + EXIT;

export default function JourneySection() {
    const [active, setActive] = useState(0);
    const sectionRef = useRef(null);

    // The tall section scrolls while its inner screen stays sticky; that scroll
    // drives the panels sideways and the truck along the road. Milestone N is
    // centred at time ENTER + N.
    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const tl = gsap.timeline({
                    defaults: { duration: 1, ease: "power1.inOut" },
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 0.5,
                    },
                    onUpdate: () => setActive(
                            gsap.utils.clamp(0, LAST, Math.round(tl.time() - ENTER))
                        ),
                });

                const wheels = { transformOrigin: "50% 50%" };

                // The trail's end always sits under the truck's centre
                // (truck xPercent / 100 + 0.125), even off-screen.
                tl.fromTo(
                    "[data-truck]",
                    { xPercent: -30 },
                    { xPercent: 0, duration: ENTER, ease: "power1.out" },
                    0
                )
                    .fromTo(
                        "[data-trail]",
                        { scaleX: -0.175 },
                        { scaleX: 0.125, duration: ENTER, ease: "power1.out" },
                        0
                    )
                    .fromTo(
                        "[data-wheel]",
                        { rotation: -720, ...wheels },
                        { rotation: 0, duration: ENTER, ease: "power1.out" },
                        0
                    );

                for (let i = 0; i < LAST; i++) {
                    const next = i + 1;
                    const at = ENTER + i;
                    tl.to("[data-track]", { xPercent: -100 * next }, at)
                        .to("[data-truck]", { xPercent: 25 * next }, at)
                        .to("[data-trail]", { scaleX: 0.125 + 0.25 * next }, at)
                        .to("[data-wheel]", { rotation: 720 * next, ...wheels }, at);
                }

                const leave = { duration: EXIT, ease: "power1.in" };
                const exitAt = ENTER + LAST + PAUSE;
                tl.to("[data-truck]", { xPercent: 110, ...leave }, exitAt)
                    .to("[data-trail]", { scaleX: 1.225, ...leave }, exitAt)
                    .to(
                        "[data-wheel]",
                        { rotation: 720 * (LAST + 1), ...wheels, ...leave },
                        exitAt
                    );

                gsap.to("[data-truck-body]", {
                    y: -1.5,
                    duration: 0.22,
                    ease: "sine.inOut",
                    repeat: -1,
                    yoyo: true,
                });
            },
            sectionRef
        );

        return () => mm.revert();
    }, []);

    const goTo = (index) => {
        const section = sectionRef.current;
        const top = section.getBoundingClientRect().top + window.scrollY;
        const range = section.offsetHeight - window.innerHeight;
        window.scrollTo({ top: top + (range * (ENTER + index)) / TOTAL });
    };

    return (
        <section
            ref={sectionRef}
            aria-labelledby="journey-title"
            className="relative h-[580svh] w-full bg-white text-[#1C1C1C] motion-reduce:h-auto"
        >
            <div className="sticky top-0 flex h-svh flex-col overflow-hidden pt-[84px] motion-reduce:static motion-reduce:h-auto">
                <div className="px-5 pt-6 sm:px-12 lg:px-[8vw] lg:pt-10">
                    <p className="mb-2 text-[11px] font-bold tracking-[0.2em] text-[#7B2D25] uppercase sm:text-xs">
                        The future of Sundaram Electricals
                    </p>
                    <h2
                        id="journey-title"
                        className="text-2xl leading-[1.15] font-bold tracking-tight sm:text-3xl lg:text-4xl"
                    >
                        Building Today.{" "}
                        <span className="text-[#7B2D25]">Ready for Tomorrow.</span>
                    </h2>
                    <span
                        aria-hidden="true"
                        className="mt-3 block h-0.5 w-16 bg-[#7B2D25] lg:mt-4"
                    />
                </div>

                {/* Road: truck on top, one stop per milestone below */}
                <nav
                    aria-label="Our journey"
                    className="relative mt-4 shrink-0 lg:mt-6 motion-reduce:hidden"
                >
                    <div
                        data-truck
                        aria-hidden="true"
                        className="pointer-events-none relative z-10 w-full"
                    >
                        <Truck className="ml-[12.5%] w-[88px] -translate-x-1/2 sm:w-[130px] lg:w-[170px]" />
                    </div>

                    <div aria-hidden="true" className="relative h-1.5 bg-[#1C1C1C]/10">
                        <div
                            data-trail
                            className="absolute inset-0 origin-left scale-x-0 bg-[#7B2D25]"
                        />
                    </div>

                    <ol className="grid grid-cols-4">
                        {MILESTONES.map(({ id, label }, index) => {
                            const isActive = active === index;
                            return (
                                <li key={id} className="relative">
                                    <span
                                        aria-hidden="true"
                                        className={`absolute -top-[13px] left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border-4 bg-white transition-colors duration-300 ${
                                            index <= active
                                                ? "border-[#7B2D25]"
                                                : "border-[#D2D2D2]"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => goTo(index)}
                                        aria-current={isActive ? "step" : undefined}
                                        className={`flex w-full cursor-pointer flex-col items-center gap-1 pt-5 pb-2 text-xs whitespace-nowrap transition-colors duration-300 sm:text-base lg:text-lg ${
                                            isActive
                                                ? "font-bold text-[#7B2D25]"
                                                : "text-[#1C1C1C]/60 hover:text-[#7B2D25]"
                                        }`}
                                    >
                                        <span className="text-[11px] font-bold tabular-nums sm:text-xs">
                                            0{index + 1}
                                        </span>
                                        {label}
                                    </button>
                                </li>
                            );
                        })}
                    </ol>
                </nav>

                <div
                    data-track
                    className="flex min-h-0 flex-1 motion-reduce:flex-col"
                >
                    {MILESTONES.map(({ id, label, title, desc, Art }) => (
                        <article
                            key={id}
                            className="flex w-full shrink-0 items-start px-5 pt-6 sm:px-12 sm:pt-10 lg:items-center lg:px-[8vw] lg:pt-0 lg:pb-8 motion-reduce:py-12"
                        >
                            <div className="relative w-full">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 320 220"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    className="pointer-events-none absolute top-1/2 right-0 w-[min(75%,500px)] -translate-y-1/2 text-[#7B2D25]/[0.13] lg:text-[#7B2D25]/25"
                                >
                                    <Art />
                                </svg>

                                <div className="relative max-w-[680px]">
                                    <p className="text-xs font-bold tracking-[0.18em] text-[#7B2D25] uppercase">
                                        {label}
                                    </p>
                                    <h3 className="mt-3 text-2xl leading-[1.2] font-bold tracking-tight sm:text-4xl">
                                        {title}
                                    </h3>
                                    <p className="mt-4 text-[15px] leading-[1.6] text-[#1C1C1C]/80 sm:text-justify sm:text-[17px] sm:leading-[1.75]">
                                        {desc}
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Truck({ className }) {
    return (
        <svg viewBox="0 0 200 96" fill="none" className={className}>
            <g data-truck-body>
                <rect x="4" y="8" width="126" height="66" rx="5" fill="#7B2D25" />
                <path d="M4 58h126v11a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#5E211B" />
                <text
                    x="67"
                    y="39"
                    textAnchor="middle"
                    fontSize="16"
                    fontWeight="800"
                    letterSpacing="1"
                    fill="#fff"
                >
                    SUNDARAM
                </text>
                <path
                    d="M134 26h28a8 8 0 0 1 7 4l13 20 10 4a6 6 0 0 1 4 6v14h-62z"
                    fill="#B84A3E"
                />
                <path d="M144 33h16a4 4 0 0 1 3 2l9 15h-28z" fill="#FBEDEA" />
                <path d="M144 57h9" stroke="#5E211B" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="190" y="59" width="6" height="7" rx="2" fill="#F6C667" />
                <rect x="126" y="70" width="72" height="6" rx="2" fill="#1C1C1C" />
            </g>
            {[38, 162].map((cx) => (
                <g key={cx} data-wheel>
                    <circle cx={cx} cy="80" r="15" fill="#1C1C1C" />
                    <circle cx={cx} cy="80" r="7.5" fill="#E6E0D6" />
                    <path
                        d={`M${cx - 7} 80h14M${cx} 73v14`}
                        stroke="#1C1C1C"
                        strokeWidth="2"
                    />
                </g>
            ))}
        </svg>
    );
}

/* Line drawings beside each milestone, all on a 320 x 220 canvas. */

function GrowthArt() {
    return (
        <>
            <rect x="20" y="14" width="280" height="172" rx="8" />
            <path d="M20 40h280M160 186v20M116 206h88" />
            <circle cx="34" cy="27" r="3" />
            <circle cx="46" cy="27" r="3" />
            <path d="M52 166v-34h28v34M104 166v-52h28v52M156 166V96h28v70M208 166V76h28v90M40 166h240" />
            <path d="M56 112l52-20 52-18 76-22M222 48l14 4-6 13" />
        </>
    );
}

function WarehouseArt() {
    return (
        <>
            <path d="M20 200V84l140-64 140 64v116zM60 200V104h200v96M60 122h200" />
            <path d="M84 160h40v40H84zM124 160h40v40h-40zM104 122h40v38h-40zM184 160h52v40h-52z" />
            <path d="M104 160v12M144 160v12M124 122v12M210 160v14" />
            <path d="M8 200h304" />
        </>
    );
}

function OnTimeArt() {
    return (
        <>
            <path d="M96 176c-34-44-52-68-52-94a52 52 0 0 1 104 0c0 26-18 50-52 94z" />
            <circle cx="96" cy="82" r="20" />
            <circle cx="236" cy="126" r="54" />
            <circle cx="236" cy="126" r="4" />
            <path d="M236 122V90M240 126l22 14M236 72v8M236 172v8M182 126h8M282 126h8" />
            <path d="M96 176c20 34 84 34 112 2" strokeDasharray="5 6" />
        </>
    );
}

function AwardArt() {
    return (
        <>
            <circle cx="160" cy="84" r="66" />
            <circle cx="160" cy="84" r="50" strokeDasharray="4 6" />
            <path d="M160 52l10 21 23 3-17 16 4 23-20-11-20 11 4-23-17-16 23-3z" />
            <path d="M120 138l-22 68 28-10 16 22 18-68 18 68 16-22 28 10-22-68" />
        </>
    );
}
