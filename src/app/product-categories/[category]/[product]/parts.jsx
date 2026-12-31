"use client";

import { useState } from "react";

export function ShareButton({ title }) {
    const [copied, setCopied] = useState(false);

    const share = async () => {
        const url = window.location.href;
        try {
            if (navigator.share) {
                await navigator.share({ title, url });
                return;
            }
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // The visitor closed the share window
        }
    };

    return (
        <div className="flex shrink-0 items-center gap-2">
            <span role="status" className="text-sm text-[#4B5563]">
                {copied && "Link copied"}
            </span>
            <button
                type="button"
                aria-label="Share this product"
                onClick={share}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-[#7B2D25]/8 hover:text-[#7B2D25]"
            >
                <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                >
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <path d="m8.600 10.500 6.800-4M8.600 13.500l6.800 4" />
                </svg>
            </button>
        </div>
    );
}

export function ProductTabs({ specs, details }) {
    const tabs = [
        specs.length > 0 && { id: "specs", label: "Product Specification" },
        details && { id: "details", label: "Product Details" },
    ].filter(Boolean);
    const [active, setActive] = useState(tabs[0]?.id);

    if (tabs.length === 0) return null;

    const onKeyDown = (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        const other = tabs.find(({ id }) => id !== active);
        if (!other) return;
        setActive(other.id);
        document.getElementById(`tab-${other.id}`)?.focus();
    };

    return (
        <section aria-label="Product information" className="mt-4 rounded-xl bg-white p-5 sm:p-7">
            <div role="tablist" onKeyDown={onKeyDown} className="flex gap-6">
                {tabs.map(({ id, label }) => (
                    <button
                        key={id}
                        id={`tab-${id}`}
                        type="button"
                        role="tab"
                        aria-selected={active === id}
                        aria-controls="product-tab"
                        tabIndex={active === id ? 0 : -1}
                        onClick={() => setActive(id)}
                        className="cursor-pointer border-b-2 border-transparent pb-2.5 font-semibold text-[#6B7280] transition-colors hover:text-[#7B2D25] aria-selected:border-[#7B2D25] aria-selected:text-[#7B2D25]"
                    >
                        {label}
                    </button>
                ))}
            </div>
            <div id="product-tab" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-5">
                {active === "specs" ? (
                    <dl>
                        {specs.map(([label, value], index) => (
                            <div key={index} className="flex justify-between gap-6 py-2.5">
                                <dt className="text-[#4B5563]">{label}</dt>
                                <dd className="min-w-0 text-right font-semibold break-words">{value}</dd>
                            </div>
                        ))}
                    </dl>
                ) : (
                    <p className="max-w-4xl leading-relaxed whitespace-pre-line">{details}</p>
                )}
            </div>
        </section>
    );
}
