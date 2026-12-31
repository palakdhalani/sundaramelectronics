"use client";

import { useEffect, useRef, useState } from "react";
import { LISTS } from "../_lib/content";
import { useContent } from "./store";
import { Button, Field, IconButton, moveItem, PageTitle, Thumb } from "./ui";

export default function ListEditor({ listId, titleLevel }) {
    const { draft, setList, setToast } = useContent();
    const [query, setQuery] = useState("");
    const [editing, setEditing] = useState(null);

    const config = LISTS[listId];
    const items = draft.lists[listId];
    const search = query.trim().toLowerCase();
    const shown = items.filter((item) =>
        item[config.titleKey].toLowerCase().includes(search)
    );

    const remove = (item) => {
        setList(
            listId,
            items.filter(({ id }) => id !== item.id)
        );
        setToast({
            message: `${item[config.titleKey]} deleted.`,
            undo: () => setList(listId, items),
        });
    };

    const submit = (item) => {
        const exists = items.some(({ id }) => id === item.id);
        setList(
            listId,
            exists
                ? items.map((other) => (other.id === item.id ? item : other))
                : [...items, item]
        );
        setEditing(null);
    };

    return (
        <>
            <PageTitle
                title={config.name}
                level={titleLevel}
                action={
                    <Button
                        look="primary"
                        onClick={() =>
                            setEditing({
                                id: crypto.randomUUID(),
                                // Saving rejects a list that is missing
                                ...Object.fromEntries(
                                    config.fields
                                        .filter(({ type }) => type === "list")
                                        .map(({ key }) => [key, []])
                                ),
                            })
                        }
                    >
                        Add {config.singular}
                    </Button>
                }
            >
                {config.usedOn}
            </PageTitle>

            {items.length > 5 && (
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    aria-label={`Search ${config.name.toLowerCase()}`}
                    placeholder="Search by name"
                    className="mb-4 block w-full max-w-sm rounded-md border border-[#B9C1C6] bg-white px-3 py-2.5 text-[15px] placeholder:text-[#5F6A71] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2D25]"
                />
            )}

            <ul className="divide-y divide-[#D9DEE1] rounded-lg border border-[#D9DEE1] bg-white">
                {shown.map((item) => {
                    const index = items.indexOf(item);
                    const name = item[config.titleKey];
                    return (
                        <li
                            key={item.id}
                            className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3"
                        >
                            <Thumb src={item[config.imageKey]} />
                            <div className="min-w-0 flex-1">
                                <p className="font-medium">{name}</p>
                                {config.subtitleKey && (
                                    <p className="text-sm text-[#4C575E]">
                                        {item[config.subtitleKey]}
                                    </p>
                                )}
                            </div>
                            <div className="flex items-center max-sm:w-full max-sm:justify-end">
                                {!search && (
                                    <>
                                        <IconButton
                                            icon="up"
                                            label={`Move ${name} up`}
                                            disabled={index === 0}
                                            onClick={() =>
                                                setList(listId, moveItem(items, index, index - 1))
                                            }
                                        />
                                        <IconButton
                                            icon="down"
                                            label={`Move ${name} down`}
                                            disabled={index === items.length - 1}
                                            onClick={() =>
                                                setList(listId, moveItem(items, index, index + 1))
                                            }
                                        />
                                    </>
                                )}
                                <IconButton
                                    icon="trash"
                                    label={`Delete ${name}`}
                                    onClick={() => remove(item)}
                                />
                                <Button
                                    className="ml-2"
                                    aria-label={`Edit ${name}`}
                                    onClick={() => setEditing(item)}
                                >
                                    Edit
                                </Button>
                            </div>
                        </li>
                    );
                })}
                {shown.length === 0 && (
                    <li className="px-4 py-8 text-[15px] text-[#4C575E]">
                        {items.length === 0
                            ? `Nothing here yet. Add the first ${config.singular} to show it on the website.`
                            : `No match for “${query}”. Check the spelling or clear the search.`}
                    </li>
                )}
            </ul>

            {editing && (
                <ItemDialog
                    key={editing.id}
                    config={config}
                    item={editing}
                    isNew={!items.some(({ id }) => id === editing.id)}
                    onSubmit={submit}
                    onClose={() => setEditing(null)}
                />
            )}
        </>
    );
}

function ItemDialog({ config, item, isNew, onSubmit, onClose }) {
    const dialogRef = useRef(null);
    const [values, setValues] = useState(item);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    const action = `${isNew ? "Add" : "Update"} ${config.singular}`;

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby="item-title"
            onCancel={(event) => {
                // File pickers also fire "cancel", and it bubbles up to here.
                if (event.target !== dialogRef.current) return;
                event.preventDefault();
                onClose();
            }}
            className="m-auto max-h-[92svh] w-[min(560px,calc(100vw-24px))] rounded-lg bg-white p-0 text-[#1E2428] backdrop:bg-[#1E2428]/55"
        >
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    onSubmit(values);
                }}
            >
                <div className="flex items-center justify-between border-b border-[#D9DEE1] py-3 pr-3 pl-6">
                    <h2 id="item-title" className="text-lg font-semibold">
                        {isNew ? `New ${config.singular}` : `Edit ${config.singular}`}
                    </h2>
                    <IconButton icon="close" label="Close" onClick={onClose} />
                </div>
                <div className="space-y-6 px-6 py-6">
                    {config.fields.map((field) => (
                        <Field
                            key={field.key}
                            field={field}
                            value={values[field.key]}
                            onChange={(next) =>
                                setValues((current) => ({ ...current, [field.key]: next }))
                            }
                        />
                    ))}
                </div>
                <div className="flex justify-end gap-3 border-t border-[#D9DEE1] px-6 py-4">
                    <Button onClick={onClose}>Cancel</Button>
                    <Button look="primary" type="submit">
                        {action}
                    </Button>
                </div>
            </form>
        </dialog>
    );
}
