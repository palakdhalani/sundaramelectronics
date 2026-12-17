"use client";

const PRODUCT_LINKS = [
  { label: "BLDC Ceiling Fans", href: "#products" },
  { label: "Decorative Fans", href: "#products" },
  { label: "Premium Ceiling Fans", href: "#products" },
  { label: "Standard & Heavy-Duty", href: "#products" },
];

const COMPANY_COL_1 = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Blog", href: "#articles" },
];

const COMPANY_COL_2 = [
  { label: "Business Segments", href: "#presence" },
  { label: "Our Clients", href: "#clients" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      aria-label="Footer"
      className="w-full border-t border-[#1C1C1C]/10 bg-[#F8F7F4] pt-10 text-[#1C1C1C] sm:pt-12"
    >
      <div className="w-full px-6 sm:px-10 md:px-12">
        {/* Top Row: Mailing List + Products + Company */}
        <div className="grid grid-cols-1 gap-8 pb-8 lg:grid-cols-12">
          {/* Mailing List */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.16em] text-[#1C1C1C] uppercase">
              Join Our Mailing List
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5 flex max-w-sm items-center border-b border-[#1C1C1C]/30 pb-2.5"
            >
              <input
                type="email"
                required
                placeholder="Email"
                aria-label="Email address"
                className="w-full bg-transparent text-sm text-[#1C1C1C] placeholder:text-[#1C1C1C]/45 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="ml-3 text-base font-bold text-[#1C1C1C] transition-colors hover:text-[#7B2D25]"
              >
                ↗
              </button>
            </form>
          </div>

          {/* Products */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#7B2D25] uppercase">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-[#1C1C1C]/80 transition-colors hover:text-[#7B2D25]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company (2 sub-columns) */}
          <div className="lg:col-span-4">
            <div className="w-fit">
              <h3 className="pl-12 text-xs font-bold tracking-[0.16em] text-[#7B2D25] uppercase">
                Company
              </h3>
              <div className="mt-4 flex gap-10">
              <ul className="space-y-2.5">
                {COMPANY_COL_1.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#1C1C1C]/80 transition-colors hover:text-[#7B2D25]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {COMPANY_COL_2.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#1C1C1C]/80 transition-colors hover:text-[#7B2D25]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Row: 3 Addresses + Contact & Socials */}
        <div className="grid grid-cols-1 gap-8 border-t border-[#1C1C1C]/10 py-7 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-base font-bold text-[#7B2D25]">
              Head Office Address
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#1C1C1C]/75">
              Plot No: 255, opp. PGVCL office, Sector 1A,
              <br />
              Gandhidham, Gujarat 370201, India.
            </p>
          </div>

          <div>
            <h3 className="text-base font-bold text-[#7B2D25]">
              Plant Address
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#1C1C1C]/75">
              Gandhidham Industrial Area,
              <br />
              Kachchh, Gujarat 370201, India.
            </p>
          </div>

          <div>
            <h3 className="text-base font-bold text-[#7B2D25]">
              Warehouse Address
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#1C1C1C]/75">
              Sector 1A Logistics Zone,
              <br />
              Gandhidham, Gujarat 370201, India.
            </p>
          </div>

          <div>
            <h3 className="text-base font-bold text-[#7B2D25]">Contact</h3>
            <div className="mt-3 space-y-2 text-sm text-[#1C1C1C]/85">
              <a
                href="mailto:sales@sundaramelectricals.com"
                className="flex items-center gap-2.5 transition-colors hover:text-[#7B2D25]"
              >
                <svg className="h-4 w-4 shrink-0 fill-none stroke-[#7B2D25]" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>sales@sundaramelectricals.com</span>
              </a>
              <a
                href="tel:+919825229303"
                className="flex items-center gap-2.5 transition-colors hover:text-[#7B2D25]"
              >
                <svg className="h-4 w-4 shrink-0 fill-none stroke-[#7B2D25]" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+91 98252 29303 (Mr Dhirendra G Sanklecha)</span>
              </a>
              <a
                href="tel:+919979447944"
                className="flex items-center gap-2.5 transition-colors hover:text-[#7B2D25]"
              >
                <svg className="h-4 w-4 shrink-0 fill-none stroke-[#7B2D25]" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+91 99794 47944 (Mr Hardik K Sanklecha)</span>
              </a>
            </div>

            {/* Socials (LinkedIn & Instagram) */}
            <div className="mt-5 flex items-center gap-4 text-[#1C1C1C]">
              <a
                href="https://www.linkedin.com/company/sundaram-electricals/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-[#7B2D25]"
              >
                <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/sundaramelectrical/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-[#7B2D25]"
              >
                <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Oversized Brand Name: Sundaram (Large) + Electronics (Smaller) */}
        <div className="pt-2 pb-4 select-none">
          <p className="flex flex-wrap items-baseline gap-x-3 font-black leading-[0.9] tracking-tight">
            <span className="text-[clamp(2.5rem,10vw,8.5rem)] text-[#7B2D25]">
              Sundaram
            </span>
            <span className="text-[clamp(1.75rem,5.2vw,4.5rem)] text-[#1C1C1C]">
              Electronics
            </span>
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#1C1C1C]/10 py-4 text-[11px] font-medium tracking-wider text-[#1C1C1C]/60 uppercase sm:flex-row sm:items-center">
          <p>©2026, SUNDARAM ELECTRONICS</p>
          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-[#7B2D25]">
              Terms and Conditions
            </a>
            <a href="#contact" className="hover:text-[#7B2D25]">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
