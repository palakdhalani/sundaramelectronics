import "server-only";
import { unstable_cache } from "next/cache";
import { getDb } from "./db";
import { INITIAL_CONTENT, LISTS, SETTINGS_GROUPS } from "../app/admin/_lib/content";

export const CONTENT_TAG = "content";
const DOC_ID = "site";
const RETRY_MS = 30_000;

// The code holds the list of sections and fields; the database holds only what
// they are set to. A field that was never saved keeps its starting value.
function withSaved(saved) {
    return {
        pages: Object.fromEntries(
            Object.entries(INITIAL_CONTENT.pages).map(([pageId, page]) => [
                pageId,
                {
                    ...page,
                    sections: page.sections.map((section) => {
                        const stored = saved?.pages?.[pageId]?.[section.id];
                        return {
                            ...section,
                            visible: stored?.visible ?? section.visible,
                            values: { ...section.values, ...stored?.values },
                        };
                    }),
                },
            ])
        ),
        lists: { ...INITIAL_CONTENT.lists, ...saved?.lists },
        settings: { ...INITIAL_CONTENT.settings, ...saved?.settings },
    };
}

const readSaved = async () => {
    const db = await getDb();
    return db.collection("content").findOne({ _id: DOC_ID }, { projection: { _id: 0, updatedAt: 0 } });
};

// For the admin panel: always fresh, and an unreachable database is an error,
// so that starting values can never be saved over real content.
export const getAdminContent = async () => withSaved(await readSaved());

const readCached = unstable_cache(readSaved, ["site-content"], {
    tags: [CONTENT_TAG],
    revalidate: 300,
});

let retryAt = 0;

// For the website: cached, and it falls back to the starting content so that
// the site stays up when the database cannot be reached.
export async function getSiteContent() {
    if (Date.now() < retryAt) return forSite(withSaved(null));
    try {
        return forSite(withSaved(await readCached()));
    } catch (error) {
        retryAt = Date.now() + RETRY_MS;
        console.error("Showing starting content, database not reachable:", error.message);
        return forSite(withSaved(null));
    }
}

// { pages: { home: { hero: values, … } } } with hidden sections left out
function forSite({ pages, lists, settings }) {
    return {
        pages: Object.fromEntries(
            Object.entries(pages).map(([id, { sections }]) => [
                id,
                Object.fromEntries(
                    sections.filter(({ visible }) => visible).map((s) => [s.id, s.values])
                ),
            ])
        ),
        lists,
        settings,
    };
}

export async function saveContent(input) {
    const db = await getDb();
    await db
        .collection("content")
        .replaceOne({ _id: DOC_ID }, { ...clean(input), updatedAt: new Date() }, { upsert: true });
}

// Keeps only known fields, so nothing unexpected from the browser is stored.
function clean(input) {
    return {
        pages: Object.fromEntries(
            Object.entries(INITIAL_CONTENT.pages).map(([pageId, page]) => [
                pageId,
                Object.fromEntries(
                    page.sections.map((section) => {
                        const sent = input?.pages?.[pageId]?.sections?.find(
                            ({ id }) => id === section.id
                        );
                        if (!sent) throw new Error(`Missing section: ${pageId}/${section.id}`);
                        return [
                            section.id,
                            {
                                visible: Boolean(sent.visible),
                                values: cleanFields(section.fields, sent.values),
                            },
                        ];
                    })
                ),
            ])
        ),
        lists: Object.fromEntries(
            Object.entries(LISTS).map(([id, { fields }]) => [
                id,
                cleanItems(fields, input?.lists?.[id]),
            ])
        ),
        settings: cleanFields(
            SETTINGS_GROUPS.flatMap(({ fields }) => fields),
            input?.settings
        ),
    };
}

function cleanItems(fields, items) {
    if (!Array.isArray(items)) throw new Error("Expected a list");
    return items.slice(0, 200).map((item) => ({
        id: String(item.id).slice(0, 60),
        ...cleanFields(fields, item),
    }));
}

const cleanFields = (fields, values) =>
    Object.fromEntries(
        fields.map((field) => [field.key, cleanValue(field, values?.[field.key])])
    );

function cleanValue(field, value) {
    if (field.type === "list") return cleanItems(field.fields, value);
    const text = typeof value === "string" ? value.trim().slice(0, 5000) : "";
    // Images are files on this site; links must be ordinary web addresses.
    if (field.type === "image") return /^\/(?!\/)/.test(text) ? text : "";
    if (field.inputType === "url") return /^https?:\/\//i.test(text) ? text : "";
    if (field.type === "select") {
        return field.options.some((option) => option.value === text)
            ? text
            : field.options[0].value;
    }
    return text;
}
