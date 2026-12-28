import "server-only";
import { ObjectId } from "mongodb";
import { getDb } from "./db";
import { ENQUIRY_STATUSES } from "../app/admin/_lib/content";

export async function listEnquiries() {
    const db = await getDb();
    const items = await db
        .collection("enquiries")
        .find()
        .sort({ createdAt: -1 })
        .limit(500)
        .toArray();
    return items.map(({ _id, createdAt, ...item }) => ({
        ...item,
        id: _id.toHexString(),
        received: createdAt.toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            dateStyle: "medium",
            timeStyle: "short",
        }),
    }));
}

export async function addEnquiry(enquiry) {
    const db = await getDb();
    await db
        .collection("enquiries")
        .insertOne({ ...enquiry, status: ENQUIRY_STATUSES[0], createdAt: new Date() });
}

export async function updateEnquiryStatus(id, status) {
    if (!ObjectId.isValid(id) || !ENQUIRY_STATUSES.includes(status)) {
        throw new Error("Invalid enquiry or status");
    }
    const db = await getDb();
    await db
        .collection("enquiries")
        .updateOne({ _id: new ObjectId(id) }, { $set: { status } });
}
