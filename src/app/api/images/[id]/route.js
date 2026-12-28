import { ObjectId } from "mongodb";
import { getDb } from "../../../../lib/db";

export async function GET(_request, { params }) {
    const { id } = await params;
    if (!ObjectId.isValid(id)) return new Response("Not found", { status: 404 });

    const db = await getDb();
    const image = await db.collection("images").findOne({ _id: new ObjectId(id) });
    if (!image) return new Response("Not found", { status: 404 });

    return new Response(image.data.buffer, {
        headers: {
            "Content-Type": image.type,
            "X-Content-Type-Options": "nosniff",
            // Every upload gets a new address, so a copy never goes out of date.
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
}
