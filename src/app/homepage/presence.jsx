"use client";

import { useState } from "react";

const REGIONS = [
  {
    id: "West",
    label: "West Zone",
    count: "24+",
    tagline: "Manufacturing & Port-Gateway Powerhouse",
    cities: [
      "Gandhidham (HQ)",
      "Ahmedabad",
      "Mumbai",
      "Pune",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Nashik",
    ],
  },
  {
    id: "North",
    label: "North Zone",
    count: "16+",
    tagline: "Industrial & Infrastructure Supply Corridor",
    cities: [
      "Delhi NCR",
      "Jaipur",
      "Chandigarh",
      "Ludhiana",
      "Lucknow",
      "Faridabad",
    ],
  },
  {
    id: "South",
    label: "South Zone",
    count: "15+",
    tagline: "Tech & Heavy-Engineering Distribution",
    cities: [
      "Bengaluru",
      "Chennai",
      "Hyderabad",
      "Kochi",
      "Coimbatore",
      "Visakhapatnam",
    ],
  },
  {
    id: "East",
    label: "East Zone",
    count: "10+",
    tagline: "Steel, Mining & Plant Automation Network",
    cities: [
      "Kolkata",
      "Bhubaneswar",
      "Jamshedpur",
      "Guwahati",
      "Raipur",
      "Rourkela",
    ],
  },
];

const TOUCHPOINTS = [
  { label: "Distribution Hubs", detail: "Centralized Warehousing & Dispatch" },
  { label: "Retail & Trade Marts", detail: "Direct Partner Counter Network" },
  { label: "Rapid VMI Supply", detail: "Vendor-Managed Industrial Inventory" },
  { label: "Dedicated CRMs", detail: "On-Ground Technical Support" },
];

export default function Presence() {
  const [activeRegion, setActiveRegion] = useState("West");
  const current = REGIONS.find((r) => r.id === activeRegion) || REGIONS[0];

  return (
    <section
      id="presence"
      aria-label="Pan-India Presence"
      className="w-full bg-[#1C1C1C] py-10 text-white sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-12">
        {/* Top Row: Editorial Title + Region Switcher */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#7B2D25] uppercase">
              Pan-India Presence
            </p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              National reach. Genuine local execution.
            </h2>
          </div>

          {/* Segmented Region Tabs */}
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => {
              const isSelected = activeRegion === region.id;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => setActiveRegion(region.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-bold tracking-wider uppercase transition-all duration-200 ${
                    isSelected
                      ? "bg-[#7B2D25] text-white shadow-lg shadow-[#7B2D25]/30"
                      : "border border-white/20 bg-white/5 text-white/75 hover:border-white/50 hover:text-white"
                  }`}
                >
                  {region.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Middle Row: Big Stat + Active Cities Matrix */}
        <div className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-7xl font-black tracking-tight text-[#7B2D25] sm:text-8xl">
              {current.count}
            </p>
            <p className="mt-2 text-xl font-bold text-white">
              {current.label} Cities
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/65">
              {current.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-7">
            {current.cities.map((city) => {
              const isHQ = city.includes("HQ");
              return (
                <span
                  key={city}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
                    isHQ
                      ? "bg-[#7B2D25] text-white shadow-md"
                      : "border border-white/15 bg-white/5 text-white/85"
                  }`}
                >
                  {city}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom Row: 4-Column Touchpoint Strip */}
        <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {TOUCHPOINTS.map((tp) => (
            <div
              key={tp.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#7B2D25]/60"
            >
              <p className="text-sm font-bold text-white">{tp.label}</p>
              <p className="mt-1 text-xs text-white/60">{tp.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

