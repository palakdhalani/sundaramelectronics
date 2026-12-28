import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "admin_session";
const DAYS = 7;

const digest = (value) => createHash("sha256").update(value).digest();
const same = (a, b) => timingSafeEqual(digest(a), digest(b));

function config() {
    const { ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !SESSION_SECRET) {
        throw new Error("Set ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET in .env.local.");
    }
    return { ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET };
}

// The password is part of the key, so changing it signs everyone out.
function sign(expires) {
    const { ADMIN_PASSWORD, SESSION_SECRET } = config();
    return createHmac("sha256", `${SESSION_SECRET}:${ADMIN_PASSWORD}`)
        .update(String(expires))
        .digest("hex");
}

export function credentialsMatch(email, password) {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = config();
    const emailOk = same(email.trim().toLowerCase(), ADMIN_EMAIL.trim().toLowerCase());
    const passwordOk = same(password, ADMIN_PASSWORD);
    return emailOk && passwordOk;
}

export async function startSession() {
    const expires = Date.now() + DAYS * 24 * 60 * 60 * 1000;
    (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        expires: new Date(expires),
    });
}

export async function endSession() {
    (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
    const token = (await cookies()).get(COOKIE)?.value;
    if (!token) return false;
    const [expires, signature] = token.split(".");
    if (!signature || !(Number(expires) > Date.now())) return false;
    return same(signature, sign(expires));
}
