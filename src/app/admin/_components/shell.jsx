"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HOME_SCREENS, listHref, LISTS } from "../_lib/content";
import { signOut } from "../actions";
import { useContent } from "./store";
import { Button, FOCUS, IconButton } from "./ui";

export default function Shell({ children }) {
    const { draft, dirty, saving, enquiries, toast, setToast, save, discard } =
        useContent();
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();
    const [homeOpen, setHomeOpen] = useState(pathname.startsWith("/admin/pages/home"));
    const newCount = enquiries.filter(({ status }) => status === "New").length;

    const groups = [
        {
            links: [
                { href: "/admin", label: "Overview" },
                { href: "/admin/enquiries", label: "Enquiries", count: newCount },
            ],
        },
        {
            title: "Pages",
            links: Object.values(draft.pages).map(({ id, name }) => ({
                href: `/admin/pages/${id}`,
                label: name,
                // Opens as a dropdown
                children:
                    id === "home" &&
                    HOME_SCREENS.map((screen) => ({
                        href: `/admin/pages/home/${screen.id}`,
                        label: screen.name,
                    })),
            })),
        },
        {
            title: "Content",
            links: Object.entries(LISTS)
                .map(([id, { name }]) => ({ href: listHref(id), label: name }))
                .filter(({ href }) => href.startsWith("/admin/lists/")),
        },
        {
            title: "Website",
            links: [{ href: "/admin/settings", label: "Site details" }],
        },
    ];

    return (
        <div className="lg:grid lg:grid-cols-[236px_minmax(0,1fr)]">
            <aside
                className={`border-[#C9D0D4] bg-[#DFE4E7] lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto lg:border-r ${
                    menuOpen ? "border-b" : ""
                }`}
            >
                <div className="flex items-center gap-3 px-4 py-3 lg:pt-5">
                    <Image
                        src="/logo.png"
                        alt=""
                        width={48}
                        height={48}
                        className="-my-1 h-12 w-12"
                    />
                    <p className="flex-1 leading-tight font-semibold">Sundaram admin</p>
                    <span className="lg:hidden">
                        <IconButton
                            icon={menuOpen ? "close" : "menu"}
                            label={menuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen(!menuOpen)}
                        />
                    </span>
                </div>

                <nav
                    aria-label="Admin"
                    className={`px-3 pb-6 lg:block ${menuOpen ? "" : "hidden"}`}
                >
                    {groups.map(({ title, links }) => (
                        <div key={title ?? "main"} className="mt-5 first:mt-2">
                            {title && (
                                <p className="px-3 pb-1 text-[13px] text-[#4C575E]">{title}</p>
                            )}
                            <ul>
                                {links.map(({ children: subLinks, ...link }) => (
                                    <li key={link.href}>
                                        <NavLink
                                            {...link}
                                            current={pathname === link.href}
                                            expanded={subLinks ? homeOpen : undefined}
                                            onClick={() => {
                                                // Opens the dropdown; a second click closes it.
                                                // On phones the menu stays open to show it.
                                                if (subLinks)
                                                    setHomeOpen(!homeOpen || pathname !== link.href);
                                                else setMenuOpen(false);
                                            }}
                                        />
                                        {subLinks && homeOpen && (
                                            <ul className="my-1 ml-3 border-l border-[#B4BDC2] pl-2">
                                                {subLinks.map((subLink) => (
                                                    <li key={subLink.href}>
                                                        <NavLink
                                                            {...subLink}
                                                            current={pathname === subLink.href}
                                                            onClick={() => setMenuOpen(false)}
                                                        />
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div className="mt-6 border-t border-[#C0C8CC] pt-3">
                        <button
                            type="button"
                            onClick={() => signOut()}
                            className={`flex min-h-10 w-full cursor-pointer items-center rounded-md px-3 text-[15px] hover:bg-[#CDD4D8] ${FOCUS}`}
                        >
                            Sign out
                        </button>
                    </div>
                </nav>
            </aside>

            <div className="flex min-h-svh min-w-0 flex-col">
                <main className="w-full max-w-[1180px] flex-1 px-5 py-8 lg:px-10">
                    {children}
                </main>

                {dirty && (
                    <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-end gap-3 border-t border-[#C9D0D4] bg-white px-5 py-3 lg:px-10">
                        <p className="mr-auto text-[15px] font-medium">Unsaved changes</p>
                        <Button onClick={discard} disabled={saving}>
                            Discard
                        </Button>
                        <Button look="primary" onClick={save} disabled={saving}>
                            {saving ? "Saving…" : "Save changes"}
                        </Button>
                    </div>
                )}
            </div>

            <div
                role="status"
                className="pointer-events-none fixed inset-x-4 bottom-20 z-30 flex justify-center"
            >
                {toast && (
                    <div className="pointer-events-auto flex items-center gap-4 rounded-md bg-[#1E2428] px-4 py-3 text-sm text-white">
                        {toast.message}
                        {toast.undo && (
                            <button
                                type="button"
                                className="cursor-pointer font-semibold underline underline-offset-4"
                                onClick={() => {
                                    toast.undo();
                                    setToast(null);
                                }}
                            >
                                Undo
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function NavLink({ href, label, count, current, expanded, onClick }) {
    return (
        <Link
            href={href}
            onClick={onClick}
            aria-current={current ? "page" : undefined}
            aria-expanded={expanded}
            className={`flex min-h-10 items-center justify-between rounded-md px-3 py-1.5 text-[15px] leading-snug ${FOCUS} ${
                current ? "bg-[#7B2D25] font-semibold text-white" : "hover:bg-[#CDD4D8]"
            }`}
        >
            {label}
            {count > 0 && <span className="text-[13px] tabular-nums">{count} new</span>}
        </Link>
    );
}
