"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { sendEnquiry } from "../actions";

export default function ContactSection({ content }) {
    // A new key after "Send Another" starts the form afresh
    const [round, setRound] = useState(0);
    const bubble1Ref = useRef(null);
    const bubble2Ref = useRef(null);
    const mailRef = useRef(null);
    const heartRef = useRef(null);
    const personRef = useRef(null);

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) return;

        const ctx = gsap.context(() => {
            gsap.to(bubble1Ref.current, {
                y: -10,
                duration: 2.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
            gsap.to(bubble2Ref.current, {
                y: -8,
                x: 4,
                duration: 2.6,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 0.4,
            });
            gsap.to(mailRef.current, {
                y: -12,
                rotation: 6,
                duration: 2.4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: 0.2,
            });
            gsap.to(heartRef.current, {
                scale: 1.12,
                y: -6,
                duration: 1.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
            gsap.to(personRef.current, {
                y: -3,
                duration: 2.8,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="flex min-h-screen w-full items-center bg-white px-5 pt-28 pb-24 sm:px-10 sm:pt-36 lg:px-16">
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                {/* Left Side: Animated Cartoon Desk Illustration (GIF-style loop) */}
                <div className="flex items-center justify-center lg:col-span-6">
                    <svg
                        viewBox="0 0 520 440"
                        className="h-auto w-full max-w-[580px]"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-label="Animated support illustration"
                    >
                        {/* Soft Peach Backdrop */}
                        <circle cx="245" cy="215" r="165" fill="#F9EAE3" />
                        <ellipse cx="250" cy="378" rx="165" ry="20" fill="#F3D8CE" />

                        {/* Window Frame */}
                        <rect x="250" y="68" width="110" height="130" rx="10" fill="#FFFFFF" opacity="0.75" />
                        <line x1="305" y1="68" x2="305" y2="198" stroke="#F9EAE3" strokeWidth="4" />
                        <line x1="250" y1="133" x2="360" y2="133" stroke="#F9EAE3" strokeWidth="4" />

                        {/* Floating Chat Bubble (Top Right) */}
                        <g ref={bubble1Ref}>
                            <rect x="275" y="72" width="118" height="62" rx="14" fill="#F4C7BD" />
                            <path d="M295 134 L285 148 L312 134 Z" fill="#F4C7BD" />
                            <rect x="292" y="90" width="84" height="6" rx="3" fill="#FFFFFF" />
                            <rect x="292" y="103" width="66" height="6" rx="3" fill="#FFFFFF" />
                            <circle cx="352" cy="120" r="3" fill="#7B2D25" />
                            <circle cx="362" cy="120" r="3" fill="#7B2D25" />
                            <circle cx="372" cy="120" r="3" fill="#7B2D25" />
                        </g>

                        {/* Floating Message Bubble (Top Left) */}
                        <g ref={bubble2Ref}>
                            <rect x="132" y="88" width="38" height="28" rx="8" fill="#5A5386" />
                            <circle cx="145" cy="102" r="2.5" fill="#FFFFFF" />
                            <circle cx="152" cy="102" r="2.5" fill="#FFFFFF" />
                            <circle cx="159" cy="102" r="2.5" fill="#FFFFFF" />
                        </g>

                        {/* Floating Heart Badge */}
                        <g ref={heartRef}>
                            <rect x="108" y="138" width="38" height="26" rx="8" fill="#FFFFFF" />
                            <path
                                d="M127 156 C127 156 118 150 118 145.5 C118 143 120 141.5 122 141.5 C123.5 141.5 124.8 142.4 125.5 143.5 C126.2 142.4 127.5 141.5 129 141.5 C131 141.5 133 143 133 145.5 C133 150 127 156 127 156 Z"
                                fill="#E06D61"
                            />
                        </g>

                        {/* Floating Envelope */}
                        <g ref={mailRef}>
                            <rect x="378" y="156" width="44" height="30" rx="6" fill="#F6D58E" />
                            <path d="M380 158 L400 174 L420 158" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                        </g>

                        {/* Desk Lamp */}
                        <rect x="85" y="160" width="42" height="50" rx="6" fill="#FFFFFF" />
                        <rect x="103" y="210" width="6" height="36" fill="#23223A" />
                        <ellipse cx="106" cy="246" rx="14" ry="4" fill="#23223A" />

                        {/* Plant Pot */}
                        <path d="M398 228 L422 228 L418 248 L402 248 Z" fill="#D98A7C" />
                        <ellipse cx="404" cy="218" rx="6" ry="12" transform="rotate(-20 404 218)" fill="#4D7C5B" />
                        <ellipse cx="416" cy="218" rx="6" ry="12" transform="rotate(20 416 218)" fill="#3B6347" />

                        {/* Person at Desk */}
                        <g ref={personRef}>
                            {/* Chair Back */}
                            <rect x="132" y="198" width="66" height="72" rx="22" fill="#E8ACA1" />
                            {/* Legs */}
                            <path d="M172 260 L238 286 L224 358 L204 358 L212 300 L162 282 Z" fill="#4D6832" />
                            {/* Shoe */}
                            <ellipse cx="218" cy="364" rx="20" ry="9" fill="#23223A" />
                            {/* Torso */}
                            <path d="M150 185 C150 165 198 165 204 195 L208 258 L148 258 Z" fill="#23223A" />
                            {/* Arm */}
                            <path d="M172 195 L224 236 L214 248 L162 214 Z" fill="#2D2B4A" />
                            {/* Head & Hair */}
                            <circle cx="182" cy="146" r="22" fill="#F0B598" />
                            <path d="M160 142 C160 124 196 120 202 138 C192 134 178 136 168 148 Z" fill="#1C1C1C" />
                            <path d="M172 154 C174 166 192 168 198 156" stroke="#1C1C1C" strokeWidth="5" strokeLinecap="round" />
                        </g>

                        {/* Desk */}
                        <rect x="65" y="248" width="380" height="10" rx="5" fill="#23223A" />
                        <line x1="108" y1="258" x2="88" y2="368" stroke="#23223A" strokeWidth="7" strokeLinecap="round" />
                        <line x1="402" y1="258" x2="422" y2="368" stroke="#23223A" strokeWidth="7" strokeLinecap="round" />

                        {/* Laptop */}
                        <path d="M236 248 L292 248 L314 196 L256 196 Z" fill="#7D76B5" />
                        <rect x="206" y="243" width="88" height="5" rx="2.5" fill="#5A5386" />
                    </svg>
                </div>

                {/* Right Side: Clean Minimal Form matching Reference */}
                <div className="mx-auto w-full max-w-xl lg:col-span-6">
                    <h1 className="mb-10 text-center text-4xl font-bold tracking-[0.14em] text-[#23223A] uppercase sm:text-5xl">
                        {content.heading}
                    </h1>

                    <ContactForm
                        key={round}
                        content={content}
                        onAgain={() => setRound(round + 1)}
                    />
                </div>
            </div>
        </section>
    );
}

function ContactForm({ content, onAgain }) {
    const [state, action, pending] = useActionState(sendEnquiry, {});

    if (state.sent) {
        return (
            <div className="rounded-3xl bg-[#F9EAE3] p-8 text-center">
                <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#7B2D25] text-lg font-bold text-white">
                    ✓
                </span>
                <h2 className="text-xl font-bold text-[#23223A]">
                    {content.sentHeading}
                </h2>
                <p className="mt-2 text-sm text-[#4A4A4A]">
                    {content.sentBody}
                </p>
                <button
                    type="button"
                    onClick={onAgain}
                    className="mt-6 rounded-full bg-[#23223A] px-7 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#7B2D25]"
                >
                    Send Another
                </button>
            </div>
        );
    }

    return (
        <form
            // Submitted by hand so that the text stays in place if sending fails
            onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                startTransition(() => action(data));
            }}
            className="space-y-5"
        >
            <input type="hidden" name="source" value="contact" />
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <input
                type="text"
                required
                name="name"
                autoComplete="name"
                aria-label="Name"
                placeholder="Name"
                className="w-full rounded-2xl bg-[#F5E4DC] px-6 py-4 text-base font-medium text-[#23223A] placeholder-[#6E5C55] outline-none transition-colors focus:ring-2 focus:ring-[#7B2D25]/40"
            />
            <input
                type="email"
                required
                name="email"
                autoComplete="email"
                aria-label="Email"
                placeholder="Email"
                className="w-full rounded-2xl bg-[#F5E4DC] px-6 py-4 text-base font-medium text-[#23223A] placeholder-[#6E5C55] outline-none transition-colors focus:ring-2 focus:ring-[#7B2D25]/40"
            />
            <textarea
                rows={6}
                required
                name="message"
                aria-label="Message"
                placeholder="Message"
                className="w-full resize-none rounded-2xl bg-[#F5E4DC] px-6 py-4 text-base font-medium text-[#23223A] placeholder-[#6E5C55] outline-none transition-colors focus:ring-2 focus:ring-[#7B2D25]/40"
            />
            <button
                type="submit"
                disabled={pending}
                className="w-full rounded-full bg-[#23223A] py-4 text-base font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#7B2D25] disabled:opacity-60"
            >
                {pending ? "Sending…" : "Submit"}
            </button>
            <p role="status" className="text-center text-sm font-semibold text-[#A3271B]">
                {state.error}
            </p>
        </form>
    );
}
