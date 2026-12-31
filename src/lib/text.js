// Small helpers for text that is edited in the admin panel.
export const lines = (text = "") =>
    text
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

// "Built on trust. Driven by relationships." -> one entry per sentence
export const sentences = (text = "") => text.split(/(?<=[.!?])\s+/).filter(Boolean);

export const phoneHref = (number = "") => `tel:${number.replace(/[^\d+]/g, "")}`;

export const whatsappHref = (number = "", message = "") =>
    `https://wa.me/${number.replace(/\D/g, "")}${message && `?text=${encodeURIComponent(message)}`}`;

// Adds the web address part made from each title: "Cables & Wires" -> "cables-wires".
// A repeated title gets its id added, so every item keeps its own page.
export function withSlugs(items) {
    const used = new Set();
    return items.map((item) => {
        const base = item.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
        const slug = base && !used.has(base) ? base : [base, item.id].filter(Boolean).join("-");
        used.add(slug);
        return { ...item, slug };
    });
}
