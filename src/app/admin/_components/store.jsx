"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { saveSite, setStatus } from "../actions";

const ContentContext = createContext(null);

const offline = () => ({ error: "Not saved. Check your internet connection and try again." });

export const useContent = () => useContext(ContentContext);

// Holds unsaved edits, so drafts survive moving between admin screens. Nothing
// reaches the website until save() succeeds.
export function ContentProvider({ content, savedEnquiries, children }) {
    const [saved, setSaved] = useState(content);
    const [draft, setDraft] = useState(content);
    const [enquiries, setEnquiries] = useState(savedEnquiries);
    const [saving, setSaving] = useState(false);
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

    const markEnquiry = (id, status) =>
        setEnquiries((current) =>
            current.map((item) => (item.id === id ? { ...item, status } : item))
        );

    const value = {
        draft,
        dirty,
        saving,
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
        setEnquiryStatus: async (id, status) => {
            const before = enquiries.find((item) => item.id === id).status;
            markEnquiry(id, status);
            const { error } = await setStatus(id, status).catch(offline);
            if (error) {
                markEnquiry(id, before);
                setToast({ message: error });
            }
        },
        save: async () => {
            setSaving(true);
            const { error } = await saveSite(draft).catch(offline);
            setSaving(false);
            if (!error) setSaved(draft);
            setToast({ message: error ?? "Saved. The website is updated." });
        },
        discard: () => {
            const previous = draft;
            setDraft(saved);
            setToast({ message: "Changes discarded.", undo: () => setDraft(previous) });
        },
    };

    return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
