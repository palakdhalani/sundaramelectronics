"use client";

import Link from "next/link";
import { listHref, LISTS } from "../_lib/content";
import { useContent } from "./store";
import { Breaker, FOCUS, PageTitle } from "./ui";

const LINK = `font-semibold text-[#7B2D25] underline-offset-4 hover:underline ${FOCUS}`;

export default function Overview() {
    const { draft, enquiries, toggleSection } = useContent();

    return (
        <>
            <PageTitle title="Overview">
                Each switch is one section of the website. Up is shown, down is hidden.
            </PageTitle>

            {/* The site drawn as a distribution board: one rail per page */}
            <div className="rounded-xl border border-[#B4BDC2] bg-[#D3DADD] p-3 sm:p-5">
                {Object.values(draft.pages).map((page) => (
                    <section
                        key={page.id}
                        aria-labelledby={`rail-${page.id}`}
                        className="border-b border-[#B4BDC2] py-4 first:pt-0 last:border-0 last:pb-0"
                    >
                        <div className="mb-3 flex items-baseline justify-between gap-4">
                            <h2 id={`rail-${page.id}`} className="font-semibold">
                                {page.name}
                            </h2>
                            <Link href={`/admin/pages/${page.id}`} className={`text-sm ${LINK}`}>
                                Edit page
                            </Link>
                        </div>
                        <ul className="grid grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-y-4">
                            {page.sections.map(({ id, name, visible }) => (
                                <li key={id} className="flex flex-col items-center text-center">
                                    <span className="flex w-full justify-center bg-[linear-gradient(#0000_24px,#A3ADB2_24px,#A3ADB2_36px,#0000_36px)]">
                                        <Breaker
                                            on={visible}
                                            label={`Show ${name} on ${page.name}`}
                                            onToggle={() => toggleSection(page.id, id)}
                                        />
                                    </span>
                                    <span className="mt-1.5 px-1 text-[13px] leading-tight">
                                        {name}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
                <section aria-labelledby="latest-title">
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#C9D0D4] pb-3">
                        <h2 id="latest-title" className="text-lg font-semibold">
                            Latest enquiries
                        </h2>
                        <Link href="/admin/enquiries" className={`text-sm ${LINK}`}>
                            All enquiries
                        </Link>
                    </div>
                    <ul className="divide-y divide-[#D9DEE1]">
                        {enquiries.slice(0, 5).map(({ id, name, message, status }) => (
                            <li key={id} className="flex items-start gap-4 py-3.5">
                                <div className="min-w-0 flex-1">
                                    <p className="font-medium">{name}</p>
                                    <p className="truncate text-sm text-[#4C575E]">{message}</p>
                                </div>
                                <span className="text-sm text-[#4C575E]">{status}</span>
                            </li>
                        ))}
                        {enquiries.length === 0 && (
                            <li className="py-3.5 text-[15px] text-[#4C575E]">
                                No enquiries yet.
                            </li>
                        )}
                    </ul>
                </section>

                <section aria-labelledby="content-title">
                    <h2
                        id="content-title"
                        className="border-b border-[#C9D0D4] pb-3 text-lg font-semibold"
                    >
                        Content
                    </h2>
                    <ul className="divide-y divide-[#D9DEE1]">
                        {Object.entries(LISTS).map(([id, { name }]) => (
                            <li key={id} className="flex items-center justify-between py-3.5">
                                <Link href={listHref(id)} className={LINK}>
                                    {name}
                                </Link>
                                <span className="text-sm text-[#4C575E] tabular-nums">
                                    {draft.lists[id].length} added
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </>
    );
}
