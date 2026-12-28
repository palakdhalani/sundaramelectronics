"use client";

import { startTransition, useActionState } from "react";
import { sendEnquiry } from "../actions";

export default function GetInTouch({ content, settings }) {
  const [state, action, pending] = useActionState(sendEnquiry, {});

  return (
    <section
      id="contact"
      aria-label="Get In Touch"
      className="w-full bg-[#fff] py-16 text-[#1C1C1C] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-12">
        {/* Top Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block bg-[#7B2D25]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7B2D25]">
            {content.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#1C1C1C] sm:text-5xl">
            {content.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            {content.body}
          </p>
        </div>

        {/* Two-Column Content */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Contact Info */}
          <div className="space-y-8 lg:col-span-5">
            {/* Our Location */}
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#7B2D25] text-white shadow-md">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1C1C1C]">
                  Our Location
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                  {settings.address}
                </p>
              </div>
            </div>

            {/* Technical Support */}
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#7B2D25] text-white shadow-md">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1C1C1C]">
                  Technical Support
                </h3>
                <p className="mt-1 text-sm text-[#4B5563]">
                  {settings.phone1} ({settings.phone1Name})
                </p>
                <p className="text-sm text-[#4B5563]">
                  {settings.phone2} ({settings.phone2Name})
                </p>
              </div>
            </div>

            {/* Email Inquiry */}
            <div className="flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#7B2D25] text-white shadow-md">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-[#1C1C1C]">
                  Email Inquiry
                </h3>
                <p className="mt-1 text-sm text-[#4B5563]">
                  {settings.email}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="border-l-4 border-[#7B2D25] bg-white p-7 shadow-lg sm:p-10">
              <form
                // Submitted by hand so that the text stays in place if sending fails
                onSubmit={(event) => {
                  event.preventDefault();
                  const form = event.currentTarget;
                  startTransition(() => action(new FormData(form)));
                }}
                className="space-y-4"
              >
                <input type="hidden" name="source" value="home" />
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    name="name"
                    autoComplete="name"
                    aria-label="Full Name"
                    placeholder="Full Name"
                    className="w-full border border-[#1C1C1C]/10 bg-[#F8F9FA] px-4 py-3 text-sm text-[#1C1C1C] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#7B2D25]"
                  />
                  <input
                    type="email"
                    required
                    name="email"
                    autoComplete="email"
                    aria-label="Business Email"
                    placeholder="Business Email"
                    className="w-full border border-[#1C1C1C]/10 bg-[#F8F9FA] px-4 py-3 text-sm text-[#1C1C1C] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#7B2D25]"
                  />
                  <input
                    type="tel"
                    required
                    name="phone"
                    autoComplete="tel"
                    aria-label="Phone Number"
                    placeholder="Phone Number"
                    className="w-full border border-[#1C1C1C]/10 bg-[#F8F9FA] px-4 py-3 text-sm text-[#1C1C1C] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#7B2D25]"
                  />
                  <input
                    type="text"
                    name="company"
                    autoComplete="organization"
                    aria-label="Company Name"
                    placeholder="Company Name"
                    className="w-full border border-[#1C1C1C]/10 bg-[#F8F9FA] px-4 py-3 text-sm text-[#1C1C1C] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#7B2D25]"
                  />
                </div>

                <select
                  name="type"
                  aria-label="Inquiry type"
                  defaultValue=""
                  required
                  className="w-full border border-[#1C1C1C]/10 bg-[#F8F9FA] px-4 py-3 text-sm text-[#1C1C1C] outline-none transition-colors focus:border-[#7B2D25]"
                >
                  <option value="" disabled>
                    Select Service / Inquiry Type
                  </option>
                  <option value="industrial">Industrial Procurement</option>
                  <option value="commercial">Commercial Infrastructure</option>
                  <option value="residential">Residential Infrastructure</option>
                  <option value="other">General Inquiry</option>
                </select>

                <textarea
                  name="message"
                  aria-label="Project requirements"
                  rows={4}
                  placeholder="Tell us about your project requirements..."
                  className="w-full border border-[#1C1C1C]/10 bg-[#F8F9FA] px-4 py-3 text-sm text-[#1C1C1C] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#7B2D25]"
                />

                <button
                  type="submit"
                  disabled={pending || state.sent}
                  className="w-full bg-[#7B2D25] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#5E211B] disabled:opacity-60"
                >
                  {pending ? "Sending…" : state.sent ? "Inquiry Sent ✓" : "Send Inquiry →"}
                </button>
                <p role="status" className="text-sm font-semibold text-[#A3271B]">
                  {state.error}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
