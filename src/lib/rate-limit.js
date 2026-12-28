import "server-only";
import { headers } from "next/headers";
import { getDb } from "./db";

// Counts one attempt for this visitor and says whether they are over the limit.
export async function isRateLimited(action, limit, windowMinutes) {
    const list = await headers();
    const ip = (list.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
    const windowMs = windowMinutes * 60 * 1000;
    const slot = Math.floor(Date.now() / windowMs);

    const db = await getDb();
    const entry = await db.collection("rateLimits").findOneAndUpdate(
        { _id: `${action}:${ip}:${slot}` },
        {
            $inc: { count: 1 },
            $setOnInsert: { expiresAt: new Date((slot + 1) * windowMs) },
        },
        { upsert: true, returnDocument: "after" }
    );
    return entry.count > limit;
}
