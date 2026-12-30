"use client";

import { SETTINGS_GROUPS } from "../_lib/content";
import { useContent } from "./store";
import { Field, PageTitle } from "./ui";

export default function SiteDetails() {
    return (
        <>
            <PageTitle title="Site details">
                Contact details and social links used across the website. The rest of the
                footer is under Home, Footer.
            </PageTitle>
            <SettingsGroups groups={SETTINGS_GROUPS.filter(({ footer }) => !footer)} />
        </>
    );
}

export function SettingsGroups({ groups }) {
    const { draft, setSetting } = useContent();

    return (
        <div className="divide-y divide-[#C9D0D4] border-t border-[#C9D0D4]">
            {groups.map(({ title, fields }) => (
                <section
                    key={title}
                    aria-label={title}
                    className="grid gap-5 py-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10"
                >
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {fields.map((field) => (
                            <div key={field.key} className={field.wide ? "sm:col-span-2" : ""}>
                                <Field
                                    field={field}
                                    value={draft.settings[field.key]}
                                    onChange={(next) => setSetting(field.key, next)}
                                />
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
}
