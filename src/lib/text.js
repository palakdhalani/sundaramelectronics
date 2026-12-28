// Small helpers for text that is edited in the admin panel.
export const lines = (text = "") =>
    text
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

// "Built on trust. Driven by relationships." -> one entry per sentence
export const sentences = (text = "") => text.split(/(?<=[.!?])\s+/).filter(Boolean);

export const phoneHref = (number = "") => `tel:${number.replace(/[^\d+]/g, "")}`;
