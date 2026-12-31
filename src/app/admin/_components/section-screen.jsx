"use client";

import { HOME_SCREENS, SETTINGS_GROUPS } from "../_lib/content";
import ListEditor from "./list-editor";
import { SettingsGroups } from "./site-details";
import { useContent } from "./store";
import { Breaker, Field, LivePageLink, PageTitle } from "./ui";

const FOOTER_GROUPS = SETTINGS_GROUPS.map((group) => ({
    ...group,
    fields: group.fields.filter(({ notInFooter }) => !notInFooter),
})).filter(({ fields }) => fields.length > 0).sort((a, b) => Boolean(b.footer) - Boolean(a.footer));

// Everything about one home page section on a single screen
export default function SectionScreen({ screenId }) {
    const { name, path } = HOME_SCREENS.find(({ id }) => id === screenId);
    const isFooter = screenId === "footer";

    return (
        <>
            <PageTitle title={name} action={<LivePageLink href={path} />}>
                {isFooter
                    ? "The footer is the same on every page. Contact details and social links are also used elsewhere on the website."
                    : "The text and logos of this home page section."}
            </PageTitle>
            {isFooter ? (
                <SettingsGroups groups={FOOTER_GROUPS} />
            ) : (
                <LogoSection sectionId={screenId} />
            )}
        </>
    );
}

function LogoSection({ sectionId }) {
    const { draft, toggleSection, setSectionValue } = useContent();
    const { name, visible, fields, values, managedIn } = draft.pages.home.sections.find(
        ({ id }) => id === sectionId
    );

    return (
        <>
            <div className="mb-10 rounded-lg border border-[#D9DEE1] bg-white p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-4 border-b border-[#D9DEE1] pb-5">
                    <Breaker
                        on={visible}
                        label={`Show ${name}`}
                        onToggle={() => toggleSection("home", sectionId)}
                    />
                    <p className="text-[15px]">
                        {visible
                            ? "This section is shown on the home page."
                            : "This section is hidden. Switch it on to show it on the home page."}
                    </p>
                </div>
                <div className="space-y-6">
                    {fields.map((field) => (
                        <Field
                            key={field.key}
                            field={field}
                            value={values[field.key]}
                            onChange={(next) =>
                                setSectionValue("home", sectionId, field.key, next)
                            }
                        />
                    ))}
                </div>
            </div>
            <ListEditor listId={managedIn} titleLevel={2} />
        </>
    );
}
