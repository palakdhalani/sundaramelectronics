"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { isValid } from "../_lib/content";

export const FOCUS =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2D25]";

const BUTTONS = {
    primary: "bg-[#7B2D25] text-white hover:bg-[#61221B]",
    plain: "border border-[#C3CACE] bg-white text-[#1E2428] hover:border-[#8A949A]",
    quiet: "text-[#7B2D25] hover:bg-[#7B2D25]/[0.08]",
};

export function Button({ look = "plain", className = "", ...props }) {
    return (
        <button
            type="button"
            className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-md px-4 text-sm font-semibold transition-colors disabled:cursor-default disabled:opacity-45 ${BUTTONS[look]} ${FOCUS} ${className}`}
            {...props}
        />
    );
}

const ICONS = {
    up: "m6 15 6-6 6 6",
    down: "m6 9 6 6 6-6",
    back: "m15 6-6 6 6 6",
    close: "M6 6l12 12M18 6 6 18",
    menu: "M4 7h16M4 12h16M4 17h16",
    trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
};

export function IconButton({ icon, label, className = "", ...props }) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            className={`inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#4C575E] transition-colors hover:bg-[#1E2428]/[0.07] disabled:cursor-default disabled:opacity-30 ${FOCUS} ${className}`}
            {...props}
        >
            <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d={ICONS[icon]} />
            </svg>
        </button>
    );
}

// A show/hide switch drawn as a circuit breaker: lever up and green is on.
export function Breaker({ on, onToggle, label }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label={label}
            onClick={onToggle}
            className={`relative h-[60px] w-9 shrink-0 cursor-pointer rounded-[4px] border border-[#AEB7BC] bg-[#FBFCFC] ${FOCUS}`}
        >
            <span className="absolute inset-x-[7px] inset-y-[9px] overflow-hidden rounded-[2px] bg-[#20272B]">
                <span
                    className={`absolute inset-x-0 h-1/2 transition-colors duration-150 ${
                        on ? "bottom-0 bg-[#2E8B57]" : "top-0 bg-[#7D888E]"
                    }`}
                />
                <span
                    className={`absolute inset-x-[2px] top-[2px] h-[18px] rounded-[2px] bg-[#F4F6F7] shadow-[0_1px_2px_rgba(0,0,0,0.5)] transition-transform duration-150 motion-reduce:transition-none ${
                        on ? "" : "translate-y-[18px]"
                    }`}
                />
            </span>
        </button>
    );
}

export function Thumb({ src, alt = "", className = "h-14 w-14" }) {
    return (
        <span
            className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#D9DEE1] bg-white text-center text-[11px] text-[#5F6A71] ${className}`}
        >
            {src ? (
                <Image src={src} alt={alt} fill unoptimized className="object-contain p-1" />
            ) : (
                "No image"
            )}
        </span>
    );
}

const INPUT = `w-full rounded-md border border-[#B9C1C6] bg-white px-3 py-2.5 text-[15px] text-[#1E2428] ${FOCUS}`;

export function Field({ field, value, onChange }) {
    const id = useId();
    const invalid = !isValid(field, value);
    const hintId = field.hint || invalid ? `${id}-hint` : undefined;

    if (field.type === "list") {
        return <ListField field={field} value={value} onChange={onChange} />;
    }

    if (field.type === "image") {
        return <ImageField field={field} value={value} onChange={onChange} />;
    }

    const shared = {
        id,
        value: value ?? "",
        required: field.required,
        "aria-describedby": hintId,
        "aria-invalid": invalid || undefined,
        onChange: (event) => onChange(event.target.value),
    };

    return (
        <div>
            <label htmlFor={id} className="text-sm font-semibold">
                {field.label}
            </label>
            {field.type === "textarea" ? (
                <textarea
                    {...shared}
                    rows={field.rows ?? 4}
                    className={`mt-2 block resize-y leading-relaxed ${INPUT}`}
                />
            ) : field.type === "select" ? (
                <select {...shared} className={`mt-2 block ${INPUT}`}>
                    {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            ) : (
                <input
                    {...shared}
                    type={field.inputType ?? "text"}
                    className={`mt-2 block ${INPUT}`}
                />
            )}
            {hintId && (
                <p
                    id={hintId}
                    className={`mt-1.5 text-[13px] ${invalid ? "font-semibold text-[#A3271B]" : "text-[#5F6A71]"}`}
                >
                    {invalid ? field.format.message : field.hint}
                </p>
            )}
        </div>
    );
}

function ImageField({ field, value, onChange }) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const upload = async (file) => {
        setBusy(true);
        setError("");
        try {
            const response = await fetch("/api/images", { method: "POST", body: file });
            const result = await response.json();
            if (response.ok) onChange(result.url);
            else setError(result.error);
        } catch {
            setError("The image was not uploaded. Check your internet connection.");
        }
        setBusy(false);
    };

    return (
        <div>
            <p className="text-sm font-semibold">{field.label}</p>
            <div className="mt-2 flex items-center gap-4">
                <Thumb src={value} className="h-24 w-32" />
                <div className="flex flex-wrap gap-2">
                    <label
                        className={`inline-flex min-h-10 items-center rounded-md border border-[#C3CACE] bg-white px-4 text-sm font-semibold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#7B2D25] ${
                            busy ? "opacity-60" : "cursor-pointer hover:border-[#8A949A]"
                        }`}
                    >
                        {busy ? "Uploading…" : value ? "Replace image" : "Choose image"}
                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            aria-label={`${field.label}: choose a file`}
                            disabled={busy}
                            className="sr-only"
                            onChange={(event) => {
                                const file = event.target.files?.[0];
                                event.target.value = "";
                                if (file) upload(file);
                            }}
                        />
                    </label>
                    {value && !busy && (
                        <Button look="quiet" onClick={() => onChange("")}>
                            Remove
                        </Button>
                    )}
                </div>
            </div>
            <p role="status" className="mt-1.5 text-[13px] text-[#5F6A71]">
                {error ? (
                    <span className="font-semibold text-[#A3271B]">{error}</span>
                ) : (
                    "JPG, PNG or WebP, up to 4 MB."
                )}
            </p>
        </div>
    );
}

export const moveItem = (items, from, to) => {
    const next = [...items];
    next.splice(to, 0, next.splice(from, 1)[0]);
    return next;
};

function ListField({ field, value, onChange }) {
    const items = value ?? [];
    const nameKey = field.fields[0].key;
    const [addedIds, setAddedIds] = useState([]); // new items start open

    const add = () => {
        const id = crypto.randomUUID();
        setAddedIds([...addedIds, id]);
        onChange([
            ...items,
            { id, ...Object.fromEntries(field.fields.map(({ key }) => [key, ""])) },
        ]);
    };

    return (
        <fieldset>
            <legend className="text-sm font-semibold">{field.label}</legend>
            <ul className="mt-2 divide-y divide-[#D9DEE1] rounded-md border border-[#C9D0D4]">
                {items.map((item, index) => (
                    <li key={item.id}>
                        <details className="group" open={addedIds.includes(item.id) || undefined}>
                            <summary
                                className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md px-4 text-[15px] ${FOCUS}`}
                            >
                                <span className="min-w-0 flex-1 truncate">
                                    {item[nameKey] || `New ${field.singular}`}
                                </span>
                                <span className="text-sm font-semibold text-[#7B2D25] group-open:hidden">
                                    Edit
                                </span>
                                <span className="hidden text-sm font-semibold text-[#7B2D25] group-open:inline">
                                    Close
                                </span>
                            </summary>
                            <div className="space-y-5 px-4 pt-2 pb-4">
                                {field.fields.map((inner) => (
                                    <Field
                                        key={inner.key}
                                        field={inner}
                                        value={item[inner.key]}
                                        onChange={(next) =>
                                            onChange(
                                                items.map((other) =>
                                                    other.id === item.id
                                                        ? { ...other, [inner.key]: next }
                                                        : other
                                                )
                                            )
                                        }
                                    />
                                ))}
                                <div className="flex items-center gap-1">
                                    <IconButton
                                        icon="up"
                                        label="Move up"
                                        disabled={index === 0}
                                        onClick={() => onChange(moveItem(items, index, index - 1))}
                                    />
                                    <IconButton
                                        icon="down"
                                        label="Move down"
                                        disabled={index === items.length - 1}
                                        onClick={() => onChange(moveItem(items, index, index + 1))}
                                    />
                                    <Button
                                        look="quiet"
                                        className="ml-auto"
                                        onClick={() =>
                                            onChange(items.filter((other) => other.id !== item.id))
                                        }
                                    >
                                        Delete {field.singular}
                                    </Button>
                                </div>
                            </div>
                        </details>
                    </li>
                ))}
                {items.length === 0 && (
                    <li className="px-4 py-4 text-sm text-[#5F6A71]">
                        Nothing here yet. Add the first {field.singular}.
                    </li>
                )}
            </ul>
            <Button className="mt-3" onClick={add}>
                Add {field.singular}
            </Button>
        </fieldset>
    );
}

// level 2 is for a titled part inside a screen that already has its own title
export function PageTitle({ title, children, action, level = 1 }) {
    const Heading = `h${level}`;
    return (
        <header className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <div>
                <Heading
                    className={`leading-tight font-semibold tracking-tight ${level === 1 ? "text-[28px]" : "text-xl"}`}
                >
                    {title}
                </Heading>
                {children && (
                    <p className="mt-1.5 max-w-[62ch] text-[15px] text-[#4C575E]">{children}</p>
                )}
            </div>
            {action}
        </header>
    );
}

export function LivePageLink({ href }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-10 items-center rounded-md border border-[#C3CACE] bg-white px-4 text-sm font-semibold hover:border-[#8A949A] ${FOCUS}`}
        >
            Open live page
        </a>
    );
}
