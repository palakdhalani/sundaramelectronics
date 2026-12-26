"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Each tile shows the first letter of the value's title.
const VALUES = [
    {
        title: "Quality, Ready Stock & Timely Delivery",
        body: "We maintain ready stock of a wide range of high-quality electrical products to meet urgent requirements, ensure timely delivery, and minimise delays, helping our customers keep their projects and operations running smoothly.",
    },
    {
        title: "Integrity & Transparency",
        body: "We believe in honest communication, fair pricing, and ethical business practices that build trust and lasting relationships.",
    },
    {
        title: "Innovation & Continuous Improvement",
        body: "We continuously expand our product range, improve our after sales, and adopt smarter ways to make electrical procurement simpler and more efficient.",
    },
    {
        title: "Customer First",
        body: "We understand our customers’ specific requirements and provide reliable, cost-effective electrical solutions that meet their business needs.",
    },
    {
        title: "Responsibility & Commitment",
        body: "We take ownership of every order, from enquiry to delivery, ensuring clear communication, dependable service, and responsive support.",
    },
    {
        title: "Long-Term Partnerships",
        body: "We build lasting relationships with our customers through mutual trust, consistent quality, and shared growth.",
    },
];

export default function HowWeWorkSection() {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                gsap.utils.toArray("[data-value]").forEach((row) => {
                    gsap.from(row, {
                        y: 24,
                        opacity: 0,
                        duration: 0.7,
                        ease: "power3.out",
                        scrollTrigger: { trigger: row, start: "top 90%", once: true },
                    });
                });
            },
            sectionRef
        );

        return () => mm.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            aria-labelledby="values-title"
            className="w-full bg-white px-5 py-16 text-[#1C1C1C] sm:px-12 lg:px-[8vw] lg:py-24"
        >
            <div className="mx-auto max-w-[1100px]">
                <p className="text-xs font-bold tracking-[0.14em] text-[#7B2D25] uppercase sm:text-sm">
                    Our Core Values
                </p>
                <h2
                    id="values-title"
                    className="scroll-mt-36 mt-4 text-3xl leading-[1.2] font-bold tracking-tight sm:text-4xl lg:text-[44px]"
                >
                    The values that guide the way we work.
                </h2>

                <ul className="mt-8 divide-y divide-[#1C1C1C]/10 lg:mt-12">
                    {VALUES.map(({ title, body }) => (
                        <li key={title} className="py-7">
                            <div data-value className="flex items-start gap-4 sm:gap-8">
                                <span
                                    aria-hidden="true"
                                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7B2D25]/[0.08] text-2xl font-bold text-[#7B2D25] sm:h-[68px] sm:w-[68px] sm:rounded-2xl sm:text-3xl"
                                >
                                    {title[0]}
                                </span>
                                <div className="flex-1">
                                    <h3 className="text-lg leading-snug font-bold sm:text-xl">
                                        {title}
                                    </h3>
                                    <p className="mt-2 text-[15px] leading-[1.65] text-[#1C1C1C]/75 sm:text-justify sm:text-[17px]">
                                        {body}
                                    </p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
