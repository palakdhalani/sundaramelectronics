"use client";

import { useState, useEffect, useRef, forwardRef } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "/aboutuspage" },
    { label: "Products", href: "/product-categories", dropdown: true },
    { label: "Blog", href: "#blog" },
    { label: "Contact Us", href: "/contactus" },
];

const LANGUAGES = [
    { code: "en", label: "English", short: "EN" },
    { code: "hi", label: "हिन्दी", short: "हिं" },
    { code: "gu", label: "ગુજરાતી", short: "ગુજ" },
    { code: "mr", label: "मराठी", short: "मरा" },
    { code: "ta", label: "தமிழ்", short: "தமி" },
    { code: "bn", label: "বাংলা", short: "বাং" },
];

const setTranslateCookie = (code) => {
    document.cookie = `googtrans=/en/${code}; path=/`;
};

const Chevron = ({ open }) => (
    <svg
        className={`h-4 w-4 fill-none stroke-current transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
    </svg>
);

// "Products" in the desktop bar: the label goes to the products page, the
// categories open on hover or with the arrow button.
function ProductsMenu({ label, href, categories, linkColor, open, setOpen }) {
    const hovering = useRef(false);
    const buttonRef = useRef(null);

    const onHover = (event) => {
        if (event.pointerType !== "mouse") return;
        const inside = event.type === "pointerenter";
        hovering.current = inside;
        setOpen(inside);
    };

    return (
        <div
            onPointerEnter={onHover}
            onPointerLeave={onHover}
            onBlur={(event) => {
                if (!hovering.current && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
            onKeyDown={(event) => {
                if (event.key !== "Escape" || !open) return;
                setOpen(false);
                buttonRef.current?.focus();
            }}
        >
            {/* As tall as the bar, so the pointer never leaves on its way to the panel */}
            <div
                className={`-my-2.5 flex h-[84px] items-center text-sm font-semibold tracking-wide transition-colors sm:text-base ${linkColor}`}
            >
                <Link href={href} onClick={() => setOpen(false)} className="flex h-full items-center">
                    {label}
                </Link>
                <button
                    ref={buttonRef}
                    type="button"
                    aria-label="Show product categories"
                    aria-expanded={open}
                    aria-controls="products-menu"
                    onClick={() => setOpen(hovering.current || !open)}
                    className="flex h-full cursor-pointer items-center px-1.5"
                >
                    <Chevron open={open} />
                </button>
            </div>
            {open && (
                <div id="products-menu" className="absolute inset-x-0 top-full px-5 md:px-10">
                    <div className="mx-auto max-h-[calc(100dvh-100px)] max-w-[1240px] overflow-y-auto rounded-xl border border-[#1C1C1C]/10 bg-white p-6 text-[#1C1C1C] shadow-xl">
                        <ul className="grid grid-cols-4 gap-x-4 gap-y-1">
                            {categories.map(({ id, slug, title }) => (
                                <li key={id}>
                                    <a
                                        href={`${href}/${slug}`}
                                        onClick={() => setOpen(false)}
                                        className="flex h-full min-h-14 items-center rounded-lg px-4 py-2 text-[15px] leading-5 font-semibold transition-colors hover:bg-[#7B2D25]/8 hover:text-[#7B2D25]"
                                    >
                                        {title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-4 border-t border-[#1C1C1C]/10 px-4 pt-4">
                            <Link
                                href={href}
                                onClick={() => setOpen(false)}
                                className="text-[15px] font-semibold text-[#7B2D25] hover:underline"
                            >
                                View all categories
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

const Navbar = forwardRef(function Navbar({ alwaysVisible = false, categories = [] }, ref) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [productsOpen, setProductsOpen] = useState(false);
    const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
    const [showNavbar, setShowNavbar] = useState(alwaysVisible);
    const [scrolledPastHero, setScrolledPastHero] = useState(alwaysVisible);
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
        setTranslateCookie(lang.code);

        const select = document.querySelector(".goog-te-combo");
        if (select) {
            select.value = lang.code;
            select.dispatchEvent(new Event("change"));
        }
    };

    const linkColor =
        alwaysVisible || scrolledPastHero
            ? "text-[#1C1C1C] hover:text-[#7B2D25]"
            : "text-white hover:opacity-80";

    return (
        <>
            {/* Single Shared Floating Logo (physically interpolates from Hero bottom-left to Navbar top-left) */}
            {!alwaysVisible && (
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
            )}

            <header
            ref={ref}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${alwaysVisible || showNavbar
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 pointer-events-none opacity-0"
                } ${alwaysVisible || scrolledPastHero
                    ? "border-b border-[#1C1C1C]/10 bg-white text-[#1C1C1C] shadow-md"
                    : "bg-transparent text-white"
                }`}
        >
            {/* Hidden Google Translate mount */}
            <div id="google_translate_element" className="hidden" aria-hidden="true" />

            <div className="flex w-full items-center justify-between gap-5 px-5 py-2.5 sm:px-8 md:px-10">
                {/* Left: Reserved Navbar Logo Slot + Brand Text at exact same left-0 position */}
                <a href={alwaysVisible ? "/" : "#home"} className="relative flex h-16 min-w-[200px] shrink-0 items-center">
                    <div
                        ref={navSlotRef}
                        aria-hidden={!alwaysVisible}
                        className="flex h-20 w-20 shrink-0 items-center justify-start"
                    >
                        {alwaysVisible && (
                            <Image
                                src="/footer-logo.png"
                                alt="Sundaram Electronics Logo"
                                width={80}
                                height={80}
                                className="h-16 w-16 object-contain mix-blend-multiply sm:h-20 sm:w-20"
                                priority
                            />
                        )}
                    </div>
                    <span
                        className={`absolute left-0 whitespace-nowrap text-[11px] font-extrabold tracking-[0.1em] transition-all duration-300 sm:text-base sm:tracking-[0.14em] ${
                            alwaysVisible || scrolledPastHero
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
                    {NAV_LINKS.map((link) => link.dropdown ? (
                        <ProductsMenu
                            key={link.href}
                            {...link}
                            categories={categories}
                            linkColor={linkColor}
                            open={productsOpen}
                            setOpen={setProductsOpen}
                        />
                    ) : (
                        <a
                            key={link.href}
                            href={alwaysVisible && link.href.startsWith("#") ? `/${link.href}` : link.href}
                            className={`text-sm font-semibold tracking-wide transition-colors sm:text-base ${linkColor}`}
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
                            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 512 512" className="h-4 w-4 shrink-0" aria-hidden="true">
                                <path d="M0 0h512v512H0z" fill="none" />
                                <path fill="currentColor" d="m478.33 433.6l-90-218a22 22 0 0 0-40.67 0l-90 218a22 22 0 1 0 40.67 16.79L316.66 406h102.67l18.33 44.39A22 22 0 0 0 458 464a22 22 0 0 0 20.32-30.4ZM334.83 362L368 281.65L401.17 362Zm-66.99-19.08a22 22 0 0 0-4.89-30.7c-.2-.15-15-11.13-36.49-34.73c39.65-53.68 62.11-114.75 71.27-143.49H330a22 22 0 0 0 0-44H214V70a22 22 0 0 0-44 0v20H54a22 22 0 0 0 0 44h197.25c-9.52 26.95-27.05 69.5-53.79 108.36c-31.41-41.68-43.08-68.65-43.17-68.87a22 22 0 0 0-40.58 17c.58 1.38 14.55 34.23 52.86 83.93c.92 1.19 1.83 2.35 2.74 3.51c-39.24 44.35-77.74 71.86-93.85 80.74a22 22 0 1 0 21.07 38.63c2.16-1.18 48.6-26.89 101.63-85.59c22.52 24.08 38 35.44 38.93 36.1a22 22 0 0 0 30.75-4.9Z" />
                            </svg>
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
                            alwaysVisible || scrolledPastHero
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

        </header>

            {/* Full-Screen Animated Mobile Menu */}
            <div
                aria-hidden={!menuOpen}
                className={`fixed inset-0 z-[70] flex flex-col justify-between gap-6 overflow-y-auto bg-[#7B2D25] px-6 py-6 text-white transition-all duration-300 ease-out lg:hidden ${
                    menuOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-4 opacity-0"
                }`}
            >
                <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-[0.14em] text-white/90">
                        SUNDARAM ELECTRONICS
                    </span>
                    <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close navigation menu"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                        <svg className="h-5 w-5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <nav aria-label="Mobile Navigation" className="flex flex-col items-center gap-6">
                    {NAV_LINKS.map((link) => link.dropdown ? (
                        <div key={link.href} className="flex w-full flex-col items-center">
                            <div className="relative flex items-center text-2xl font-bold tracking-wide text-white">
                                <Link href={link.href} onClick={() => setMenuOpen(false)}>
                                    {link.label}
                                </Link>
                                <button
                                    type="button"
                                    aria-label="Show product categories"
                                    aria-expanded={mobileProductsOpen}
                                    onClick={() => setMobileProductsOpen((prev) => !prev)}
                                    className="absolute left-full flex h-11 w-11 items-center justify-center"
                                >
                                    <Chevron open={mobileProductsOpen} />
                                </button>
                            </div>
                            {mobileProductsOpen && (
                                <ul className="mt-4 grid w-full max-w-md grid-cols-2 gap-x-4 rounded-xl bg-white/10 p-4">
                                    {[{ id: "", title: "View all categories" }, ...categories].map(({ id, slug, title }) => (
                                        <li key={id} className={id ? "" : "col-span-2"}>
                                            <a
                                                href={id ? `${link.href}/${slug}` : link.href}
                                                onClick={() => setMenuOpen(false)}
                                                className={`flex min-h-11 items-center py-1.5 text-[15px] leading-5 font-semibold ${id ? "" : "underline underline-offset-4"}`}
                                            >
                                                {title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ) : (
                        <a
                            key={link.href}
                            href={alwaysVisible && link.href.startsWith("#") ? `/${link.href}` : link.href}
                            onClick={() => setMenuOpen(false)}
                            className="text-2xl font-bold tracking-wide text-white transition-transform duration-200 hover:scale-105 hover:text-white/80"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#about"
                        onClick={() => setMenuOpen(false)}
                        className="mt-4 inline-flex rounded-full bg-white px-8 py-3 text-sm font-bold tracking-wider text-[#7B2D25] uppercase transition-transform duration-200 hover:scale-105"
                    >
                        Know More
                    </a>
                </nav>

                <div className="text-center text-xs text-white/60">
                    Precision Electrical &amp; Electronics Solutions
                </div>
            </div>
        </>
    );
});

export default Navbar;
