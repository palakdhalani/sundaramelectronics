"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { INITIAL_CONTENT, SAMPLE_ENQUIRIES } from "../_lib/content";

const ContentContext = createContext(null);

export const useContent = () => useContext(ContentContext);

// Holds every edit in memory, so drafts survive moving between admin screens.
// When a backend exists, load the initial state from it and persist in save().
export function ContentProvider({ children }) {
    const [saved, setSaved] = useState(INITIAL_CONTENT);
    const [draft, setDraft] = useState(INITIAL_CONTENT);
    const [enquiries, setEnquiries] = useState(SAMPLE_ENQUIRIES);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 5000);
        return () => clearTimeout(timer);
    }, [toast]);

    const dirty = draft !== saved;

    useEffect(() => {
        if (!dirty) return;
        const warn = (event) => event.preventDefault();
        window.addEventListener("beforeunload", warn);
        return () => window.removeEventListener("beforeunload", warn);
    }, [dirty]);

    const updateSection = (pageId, sectionId, change) =>
        setDraft((current) => {
            const page = current.pages[pageId];
            return {
                ...current,
                pages: {
                    ...current.pages,
                    [pageId]: {
                        ...page,
                        sections: page.sections.map((item) =>
                            item.id === sectionId ? { ...item, ...change(item) } : item
                        ),
                    },
                },
            };
        });

    const value = {
        draft,
        dirty,
        enquiries,
        toast,
        setToast,
        toggleSection: (pageId, sectionId) =>
            updateSection(pageId, sectionId, (item) => ({ visible: !item.visible })),
        setSectionValue: (pageId, sectionId, key, next) =>
            updateSection(pageId, sectionId, (item) => ({
                values: { ...item.values, [key]: next },
            })),
        setList: (listId, items) =>
            setDraft((current) => ({
                ...current,
                lists: { ...current.lists, [listId]: items },
            })),
        setSetting: (key, next) =>
            setDraft((current) => ({
                ...current,
                settings: { ...current.settings, [key]: next },
            })),
        setEnquiryStatus: (id, status) =>
            setEnquiries((current) =>
                current.map((item) => (item.id === id ? { ...item, status } : item))
            ),
        save: () => {
            setSaved(draft);
            setToast({ message: "Saved in this preview. The website has not changed." });
        },
        discard: () => {
            const previous = draft;
            setDraft(saved);
            setToast({ message: "Changes discarded.", undo: () => setDraft(previous) });
        },
    };

    return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
