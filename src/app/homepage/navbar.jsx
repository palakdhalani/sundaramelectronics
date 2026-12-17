"use client";

import { useState, useEffect, useRef, forwardRef } from "react";
import Image from "next/image";

const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Blog", href: "#blog" },
    { label: "Contact Us", href: "#contact" },
];

const LANGUAGES = [
    { code: "en", label: "English", short: "EN" },
    { code: "hi", label: "हिन्दी", short: "हिं" },
    { code: "gu", label: "ગુજરાતી", short: "ગુજ" },
    { code: "mr", label: "मराठी", short: "मरा" },
    { code: "ta", label: "தமிழ்", short: "தமி" },
    { code: "bn", label: "বাংলা", short: "বাং" },
];

const Navbar = forwardRef(function Navbar(_, ref) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [showNavbar, setShowNavbar] = useState(false);
    const [scrolledPastHero, setScrolledPastHero] = useState(false);
    const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
    const [langOpen, setLangOpen] = useState(false);

    const navSlotRef = useRef(null);
    const floatingLogoRef = useRef(null);

    useEffect(() => {
        let rafId = null;
        let heroOpened = window.scrollY > 150;

        const updatePosition = () => {
            const y = window.scrollY;
            const visible = heroOpened || y > 150;
            setShowNavbar(visible);

            // Interpolate single logo flight from hero bottom-left to navbar top-left on normal scroll
            const startY = 0;
            const endY = 350;
            const progress = Math.min(1, Math.max(0, (y - startY) / (endY - startY)));
            setScrolledPastHero(progress >= 0.95);

            const logoEl = floatingLogoRef.current;
            const heroSlot = document.getElementById("hero-logo-slot");
            const navSlot = navSlotRef.current;

            if (logoEl && heroSlot && navSlot) {
                if (!visible) {
                    logoEl.style.opacity = "0";
                    logoEl.style.pointerEvents = "none";
                    return;
                }

                const fromRect = heroSlot.getBoundingClientRect();
                const toRect = navSlot.getBoundingClientRect();

                const currentX = fromRect.left + (toRect.left - fromRect.left) * progress;
                const currentY = fromRect.top + (toRect.top - 4 - fromRect.top) * progress;
                const fromScale = fromRect.width / 128;
                const toScale = toRect.width / 128;
                const currentScale = fromScale + (toScale - fromScale) * progress;

                logoEl.style.opacity = "1";
                logoEl.style.pointerEvents = "auto";
                logoEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(${currentScale})`;
            }
        };

        const onScrollOrResize = () => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(updatePosition);
        };

        const onHeroOpened = () => {
            heroOpened = true;
            onScrollOrResize();
        };

        updatePosition();
        window.addEventListener("hero-opened", onHeroOpened);
        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize, { passive: true });
        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            window.removeEventListener("hero-opened", onHeroOpened);
            window.removeEventListener("scroll", onScrollOrResize);
            window.removeEventListener("resize", onScrollOrResize);
        };
    }, []);

    // Load Google Translate widget once
    useEffect(() => {
        if (typeof window === "undefined") return;
        if (document.getElementById("google-translate-script")) return;

        window.googleTranslateElementInit = () => {
            if (!window.google?.translate?.TranslateElement) return;
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: "en",
                    includedLanguages: LANGUAGES.map((l) => l.code).join(","),
                    autoDisplay: false,
                },
                "google_translate_element"
            );
        };

        const script = document.createElement("script");
        script.id = "google-translate-script";
        script.src =
            "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
    }, []);

    const handleSelectLanguage = (lang) => {
        setSelectedLang(lang);
        setLangOpen(false);

        // Set googtrans cookie as reliable fallback
        document.cookie = `googtrans=/en/${lang.code}; path=/`;

        const select = document.querySelector(".goog-te-combo");
        if (select) {
            select.value = lang.code;
            select.dispatchEvent(new Event("change"));
        }
    };

    return (
        <>
            {/* Single Shared Floating Logo (physically interpolates from Hero bottom-left to Navbar top-left) */}
            <a
                ref={floatingLogoRef}
                href="#home"
                aria-label="Sundaram Electronics Home"
                className="fixed top-0 left-0 z-[60] h-32 w-32 origin-top-left bg-transparent will-change-transform"
                style={{ opacity: 0, pointerEvents: "none" }}
            >
                <Image
                    src="/footer-logo.png"
                    alt="Sundaram Electronics Logo"
                    fill
                    sizes="128px"
                    className="object-contain mix-blend-multiply"
                    priority
                />
            </a>

            <header
            ref={ref}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${showNavbar
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 pointer-events-none opacity-0"
                } ${scrolledPastHero
                    ? "border-b border-[#1C1C1C]/10 bg-white text-[#1C1C1C] shadow-md"
                    : "bg-transparent text-white"
                }`}
        >
            {/* Hidden Google Translate mount */}
            <div id="google_translate_element" className="hidden" aria-hidden="true" />

            <div className="flex w-full items-center justify-between gap-5 px-5 py-2.5 sm:px-8 md:px-10">
                {/* Left: Reserved Navbar Logo Slot + Brand Text at exact same left-0 position */}
                <a href="#home" className="relative flex h-16 min-w-[200px] shrink-0 items-center">
                    <div
                        ref={navSlotRef}
                        aria-hidden="true"
                        className="h-20 w-20 shrink-0"
                    />
                    <span
                        className={`absolute left-0 whitespace-nowrap text-[11px] font-extrabold tracking-[0.1em] transition-all duration-300 sm:text-base sm:tracking-[0.14em] ${
                            scrolledPastHero
                                ? "pointer-events-none -translate-y-2 opacity-0"
                                : "translate-y-0 opacity-100 text-white"
                        }`}
                    >
                        SUNDARAM ELECTRONICS
                    </span>
                </a>

                {/* Center: Anchor Links */}
                <nav
                    aria-label="Primary Navigation"
                    className="hidden flex-1 items-center justify-center gap-8 lg:flex"
                >
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className={`text-sm font-semibold tracking-wide transition-colors sm:text-base ${
                                scrolledPastHero
                                    ? "text-[#1C1C1C] hover:text-[#7B2D25]"
                                    : "text-white hover:opacity-80"
                            }`}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Right: Google Language Dropdown + Know More Button + Mobile Toggle */}
                <div className="flex shrink-0 items-center gap-3">
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setLangOpen((prev) => !prev)}
                            aria-expanded={langOpen}
                            aria-label="Select language"
                            className="inline-flex items-center gap-2 rounded-full border border-[#1C1C1C]/25 bg-white/80 px-4 py-2 text-sm font-bold tracking-wider text-[#1C1C1C] transition-colors hover:border-[#7B2D25] hover:text-[#7B2D25]"
                        >
                            <span>{selectedLang.short}</span>
                            <span className="text-xs">▾</span>
                        </button>

                        {langOpen && (
                            <div
                                role="menu"
                                aria-label="Language options"
                                className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-[#7B2D25]/15 bg-white py-1 text-[#1C1C1C] shadow-lg"
                            >
                                {LANGUAGES.map((lang) => (
                                    <button
                                        key={lang.code}
                                        type="button"
                                        role="menuitem"
                                        onClick={() => handleSelectLanguage(lang)}
                                        className={`flex w-full items-center justify-between px-4 py-2 text-left text-xs font-semibold transition-colors hover:bg-[#7B2D25]/10 hover:text-[#7B2D25] ${selectedLang.code === lang.code
                                            ? "bg-[#7B2D25]/10 text-[#7B2D25]"
                                            : ""
                                            }`}
                                    >
                                        <span>{lang.label}</span>
                                        <span className="text-[10px] opacity-60">{lang.short}</span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <a
                        href="#about"
                        className="hidden rounded-full bg-[#7B2D25] px-6 py-2.5 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#63231d] sm:inline-flex"
                    >
                        Know More
                    </a>

                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-expanded={menuOpen}
                        aria-label="Toggle navigation menu"
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
                            scrolledPastHero
                                ? "border-[#1C1C1C]/20 text-[#1C1C1C]"
                                : "border-white/40 bg-white/15 text-white"
                        }`}
                    >
                        {menuOpen ? (
                            <svg className="h-5 w-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="h-5 w-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <nav
                    aria-label="Mobile Navigation"
                    className={`flex flex-col gap-3 border-t px-6 py-4 lg:hidden ${scrolledPastHero
                        ? "border-white/20 bg-[#7B2D25] text-white"
                        : "border-[#7B2D25]/15 bg-white/95 text-[#1C1C1C] backdrop-blur-md"
                        }`}
                >
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="text-sm font-semibold transition-opacity hover:opacity-80"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#about"
                        onClick={() => setMenuOpen(false)}
                        className="mt-1 inline-flex w-fit rounded-full bg-[#7B2D25] px-5 py-2 text-xs font-bold tracking-wider text-white uppercase"
                    >
                        Know More
                    </a>
                </nav>
            )}
        </header>
        </>
    );
});

export default Navbar;
