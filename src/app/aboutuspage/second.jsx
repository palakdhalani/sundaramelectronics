"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES = ["Built on trust.", "Driven by relationships."];

export default function AboutSectionTwo() {
    const sectionRef = useRef(null);
    const eyebrowRef = useRef(null);
    const lineRefs = useRef([]);
    const supportRef = useRef(null);
    const pinWrapRef = useRef(null);
    const cardRef = useRef(null);
    const imageRef = useRef(null);

    useLayoutEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            // Heading & supporting text entrance
            const textTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            });

            textTl
                .fromTo(
                    eyebrowRef.current,
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
                )
                .fromTo(
                    lineRefs.current,
                    { yPercent: 105, opacity: 0 },
                    {
                        yPercent: 0,
                        opacity: 1,
                        duration: 0.85,
                        stagger: 0.12,
                        ease: "power4.out",
                    },
                    "-=0.35"
                )
                .fromTo(
                    supportRef.current,
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
                    "-=0.45"
                );

            // Scroll-driven card expansion: pins right at the image container until it fully expands to 100vw
            const expandTl = gsap.timeline({
                scrollTrigger: {
                    trigger: pinWrapRef.current,
                    start: "top 80px",
                    end: "+=140%",
                    scrub: 1.5,
                    pin: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            expandTl
                .fromTo(
                    cardRef.current,
                    {
                        width: "66%",
                        borderRadius: "24px",
                    },
                    {
                        width: "100%",
                        borderRadius: "0px",
                        ease: "none",
                    }
                )
                .fromTo(
                    imageRef.current,
                    { scale: 1.15 },
                    { scale: 1, ease: "none" },
                    "<"
                );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="w-full bg-white pt-16 sm:pt-24">
            {/* Top Centered Typography on White Background */}
            <div className="mx-auto max-w-4xl px-6 pb-12 text-center sm:pb-16">
                <p
                    ref={eyebrowRef}
                    className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#7B2D25] uppercase sm:text-sm"
                >
                    OUR VISION &amp; SCALE
                </p>

                <h2 className="text-4xl font-bold leading-[1.04] tracking-tight text-[#1C1C1C] sm:text-6xl lg:text-[68px]">
                    {HEADLINE_LINES.map((line, idx) => (
                        <span key={line} className="block overflow-hidden pb-1">
                            <span
                                ref={(el) => {
                                    lineRefs.current[idx] = el;
                                }}
                                className="block"
                            >
                                {line}
                            </span>
                        </span>
                    ))}
                </h2>

                <p
                    ref={supportRef}
                    className="mx-auto mt-5 max-w-2xl text-sm font-normal leading-relaxed text-[#4A4A4A] sm:text-base"
                >
                    Founded in 2001 by brothers Dhirendra Sanklecha and KamalKishor
                    Sanklecha, Sundaram Electricals began as an electrical products
                    distributor with a simple belief: businesses deserve a sourcing
                    partner they can rely on. That belief laid the foundation for a
                    company built on integrity, long-term relationships, and consistent
                    service.
                </p>
            </div>

            {/* Centered Rounded Card that Pins & Expands to Full-Width on Scroll */}
            <div ref={pinWrapRef} className="flex h-[calc(100vh-80px)] w-full items-center justify-center overflow-hidden bg-white">
                <div
                    ref={cardRef}
                    className="relative h-full w-[66%] overflow-hidden rounded-3xl bg-[#EAE6DF]"
                >
                    <img
                        ref={imageRef}
                        src="/hero-bg.jpg"
                        alt="Sundaram Electronics modern industrial infrastructure"
                        className="h-full w-full object-cover will-change-transform"
                    />
                    <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                        aria-hidden="true"
                    />
                </div>
            </div>
        </section>
    );
}
