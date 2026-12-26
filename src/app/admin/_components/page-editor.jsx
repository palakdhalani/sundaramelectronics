"use client";

import { useState } from "react";
import Link from "next/link";
import { LISTS } from "../_lib/content";
import { useContent } from "./store";
import { Breaker, Button, Field, FOCUS, PageTitle } from "./ui";

export default function PageEditor({ pageId }) {
    const { draft, toggleSection, setSectionValue } = useContent();
    // Nothing is chosen at first: phones show the list, wide screens section one.
    const [chosenId, setChosenId] = useState(null);

    const page = draft.pages[pageId];
    const active = page.sections.find(({ id }) => id === chosenId) ?? page.sections[0];
    const list = active.managedIn && LISTS[active.managedIn];

    return (
        <>
            <PageTitle
                title={page.name}
                action={
                    <a
                        href={page.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-10 items-center rounded-md border border-[#C3CACE] bg-white px-4 text-sm font-semibold hover:border-[#8A949A] ${FOCUS}`}
                    >
                        Open live page
                    </a>
                }
            >
                Sections are listed in the order visitors see them.
            </PageTitle>

            <div className="items-start gap-8 lg:grid lg:grid-cols-[300px_minmax(0,1fr)]">
                <ol
                    className={`overflow-hidden rounded-xl border border-[#B4BDC2] bg-[#D3DADD] lg:block ${
                        chosenId ? "hidden" : ""
                    }`}
                >
                    {page.sections.map(({ id, name, visible }) => (
                        <li
                            key={id}
                            className={`flex items-center gap-1 border-b border-[#B4BDC2] py-1.5 pr-3 pl-1.5 last:border-0 ${
                                id === active.id ? "lg:bg-white" : ""
                            }`}
                        >
                            <button
                                type="button"
                                onClick={() => setChosenId(id)}
                                aria-current={id === active.id ? "true" : undefined}
                                className={`min-h-14 flex-1 cursor-pointer rounded-md px-3 text-left ${FOCUS}`}
                            >
                                <span
                                    className={`block ${id === active.id ? "lg:font-semibold lg:text-[#7B2D25]" : ""}`}
                                >
                                    {name}
                                </span>
                                <span className="text-[13px] text-[#4C575E]">
                                    {visible ? "Shown" : "Hidden"}
                                </span>
                            </button>
                            <Breaker
                                on={visible}
                                label={`Show ${name}`}
                                onToggle={() => toggleSection(pageId, id)}
                            />
                        </li>
                    ))}
                </ol>

                <section
                    aria-labelledby="section-title"
                    className={`rounded-lg border border-[#D9DEE1] bg-white p-5 sm:p-7 lg:block ${
                        chosenId ? "" : "hidden"
                    }`}
                >
                    <Button className="mb-5 lg:hidden" onClick={() => setChosenId(null)}>
                        Back to sections
                    </Button>
                    <h2 id="section-title" className="text-xl font-semibold">
                        {active.name}
                    </h2>
                    {!active.visible && (
                        <p className="mt-1.5 text-sm text-[#4C575E]">
                            This section is hidden. Switch it on to show it on the page.
                        </p>
                    )}
                    <div className="mt-6 space-y-6">
                        {active.fields.map((field) => (
                            <Field
                                key={`${active.id}-${field.key}`}
                                field={field}
                                value={active.values[field.key]}
                                onChange={(next) =>
                                    setSectionValue(pageId, active.id, field.key, next)
                                }
                            />
                        ))}
                    </div>
                    {list && (
                        <p className="mt-7 border-t border-[#D9DEE1] pt-5 text-[15px]">
                            To change what is listed here, go to{" "}
                            <Link
                                href={`/admin/lists/${active.managedIn}`}
                                className={`font-semibold text-[#7B2D25] underline underline-offset-4 ${FOCUS}`}
                            >
                                {list.name}
                            </Link>
                            .
                        </p>
                    )}
                </section>
            </div>
        </>
    );
}
