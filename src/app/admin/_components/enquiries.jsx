"use client";

import { useState } from "react";
import { ENQUIRY_STATUSES } from "../_lib/content";
import { useContent } from "./store";
import { Button, FOCUS, PageTitle } from "./ui";

const FILTERS = ["All", ...ENQUIRY_STATUSES];

export default function Enquiries() {
    const { enquiries, setEnquiryStatus } = useContent();
    const [filter, setFilter] = useState("All");
    const [chosenId, setChosenId] = useState(null);

    const shown = enquiries.filter(({ status }) => filter === "All" || status === filter);
    const active = enquiries.find(({ id }) => id === chosenId) ?? shown[0];

    return (
        <>
            <PageTitle title="Enquiries">
                Messages from the home page and contact page forms, newest first. Reload to
                check for new ones.
            </PageTitle>

            <div className={`mb-4 flex-wrap gap-2 lg:flex ${chosenId ? "hidden" : "flex"}`}>
                {FILTERS.map((name) => (
                    <button
                        key={name}
                        type="button"
                        aria-pressed={filter === name}
                        onClick={() => {
                            setFilter(name);
                            setChosenId(null);
                        }}
                        className={`min-h-10 cursor-pointer rounded-md border px-4 text-sm font-semibold ${FOCUS} ${
                            filter === name
                                ? "border-[#1E2428] bg-[#1E2428] text-white"
                                : "border-[#C3CACE] bg-white hover:border-[#8A949A]"
                        }`}
                    >
                        {name}
                    </button>
                ))}
            </div>

            <div className="items-start gap-8 lg:grid lg:grid-cols-[340px_minmax(0,1fr)]">
                <ul
                    className={`divide-y divide-[#D9DEE1] overflow-hidden rounded-lg border border-[#D9DEE1] bg-white lg:block ${
                        chosenId ? "hidden" : ""
                    }`}
                >
                    {shown.map(({ id, name, message, status }) => (
                        <li key={id}>
                            <button
                                type="button"
                                onClick={() => setChosenId(id)}
                                aria-current={active?.id === id ? "true" : undefined}
                                className={`block w-full cursor-pointer px-4 py-3.5 text-left -outline-offset-2! ${FOCUS} ${
                                    active?.id === id ? "lg:bg-[#F6ECEA]" : "hover:bg-[#F3F5F6]"
                                }`}
                            >
                                <span className="flex justify-between gap-3">
                                    <span className={status === "New" ? "font-semibold" : ""}>
                                        {name}
                                    </span>
                                    <span className="text-sm text-[#4C575E]">{status}</span>
                                </span>
                                <span className="mt-0.5 block truncate text-sm text-[#4C575E]">
                                    {message}
                                </span>
                            </button>
                        </li>
                    ))}
                    {shown.length === 0 && (
                        <li className="px-4 py-8 text-[15px] text-[#4C575E]">
                            {filter === "All"
                                ? "No enquiries yet. They appear here when someone sends a form."
                                : `No enquiries marked ${filter.toLowerCase()}.`}
                        </li>
                    )}
                </ul>

                {active && (
                    <article
                        className={`rounded-lg border border-[#D9DEE1] bg-white p-5 sm:p-7 lg:block ${
                            chosenId ? "" : "hidden"
                        }`}
                    >
                        <Button className="mb-5 lg:hidden" onClick={() => setChosenId(null)}>
                            Back to enquiries
                        </Button>
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <h2 className="text-xl font-semibold">{active.name}</h2>
                            <label className="flex items-center gap-2 text-sm">
                                Status
                                <select
                                    value={active.status}
                                    onChange={(event) =>
                                        setEnquiryStatus(active.id, event.target.value)
                                    }
                                    className={`min-h-10 rounded-md border border-[#B9C1C6] bg-white px-3 font-semibold ${FOCUS}`}
                                >
                                    {ENQUIRY_STATUSES.map((status) => (
                                        <option key={status}>{status}</option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <p className="mt-5 max-w-[68ch] leading-relaxed break-words whitespace-pre-line">
                            {active.message || "No message was written."}
                        </p>
                        <dl className="mt-7 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2.5 border-t border-[#D9DEE1] pt-5 text-[15px]">
                            {[
                                ["Email", active.email],
                                ["Phone", active.phone],
                                ["Company", active.company],
                                ["Looking for", active.type],
                                ["Sent from", active.source],
                                ["Received", active.received],
                            ]
                                .filter(([, value]) => value)
                                .map(([label, value]) => (
                                    <div key={label} className="contents">
                                        <dt className="text-[#4C575E]">{label}</dt>
                                        <dd className="break-words">{value}</dd>
                                    </div>
                                ))}
                        </dl>
                    </article>
                )}
            </div>
        </>
    );
}
