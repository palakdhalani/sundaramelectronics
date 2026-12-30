"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { credentialsMatch, endSession, isAdmin, startSession } from "../../lib/auth";
import { CONTENT_TAG, saveContent } from "../../lib/content";
import { updateEnquiryStatus } from "../../lib/enquiries";
import { isRateLimited } from "../../lib/rate-limit";

const SIGNED_OUT = "You have been signed out. Sign in again in a new tab, then retry.";

export async function signIn(_previous, formData) {
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    try {
        if (await isRateLimited("sign-in", 10, 15)) {
            return { error: "Too many attempts. Wait 15 minutes and try again." };
        }
        if (!credentialsMatch(email, password)) {
            return { error: "The email or password is not correct." };
        }
        await startSession();
    } catch (error) {
        console.error("Sign-in failed:", error);
        return { error: "Sign-in is not available: the database or login settings have a problem." };
    }
    redirect("/admin");
}

export async function signOut() {
    await endSession();
    redirect("/admin/login");
}

// Actions can be called directly, so each one checks the session itself.
export async function saveSite(content) {
    if (!(await isAdmin())) return { error: SIGNED_OUT };
    try {
        await saveContent(content);
    } catch (error) {
        console.error("Content not saved:", error);
        return { error: "Not saved. Check the connection and try again." };
    }
    updateTag(CONTENT_TAG);
    // Pages built while the database was unreachable do not carry the tag.
    revalidatePath("/", "layout");
    return {};
}

export async function setStatus(id, status) {
    if (!(await isAdmin())) return { error: SIGNED_OUT };
    try {
        await updateEnquiryStatus(String(id), status);
        return {};
    } catch (error) {
        console.error("Status not saved:", error);
        return { error: "The status was not saved. Try again." };
    }
}
