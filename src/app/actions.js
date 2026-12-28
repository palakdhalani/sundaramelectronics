"use server";

import { addEnquiry } from "../lib/enquiries";
import { isRateLimited } from "../lib/rate-limit";

const TYPES = {
    industrial: "Industrial Procurement",
    commercial: "Commercial Infrastructure",
    residential: "Residential Infrastructure",
    other: "General Inquiry",
};

// Used by the home page and contact page forms.
export async function sendEnquiry(_previous, formData) {
    const read = (key, max) => String(formData.get(key) ?? "").trim().slice(0, max);

    // Hidden field that people never see; only bots fill it in.
    if (read("website", 10)) return { sent: true };

    const name = read("name", 120);
    const email = read("email", 200);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { error: "Please enter your name and a valid email address." };
    }

    try {
        if (await isRateLimited("enquiry", 8, 10)) {
            return { error: "Too many messages in a short time. Please try again in 10 minutes." };
        }
        await addEnquiry({
            name,
            email,
            phone: read("phone", 40),
            company: read("company", 160),
            type: TYPES[read("type", 20)] ?? "",
            message: read("message", 4000),
            source: read("source", 10) === "home" ? "Home page form" : "Contact page form",
        });
        return { sent: true };
    } catch (error) {
        console.error("Enquiry not saved:", error);
        return {
            error: "Your message could not be sent. Please try again, or call or WhatsApp us.",
        };
    }
}
