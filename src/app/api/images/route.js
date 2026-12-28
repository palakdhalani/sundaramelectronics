import { Binary } from "mongodb";
import { isAdmin } from "../../../lib/auth";
import { getDb } from "../../../lib/db";

const MAX_BYTES = 4 * 1024 * 1024;

// Read from the file itself, because a browser can claim any type.
function imageType(bytes) {
    const text = bytes.subarray(0, 12).toString("latin1");
    if (text.startsWith("\x89PNG")) return "image/png";
    if (text.startsWith("\xff\xd8\xff")) return "image/jpeg";
    if (text.startsWith("RIFF") && text.endsWith("WEBP")) return "image/webp";
    return null;
}

export async function POST(request) {
    if (!(await isAdmin())) {
        return Response.json({ error: "Sign in again to upload." }, { status: 401 });
    }
    if (Number(request.headers.get("content-length")) > MAX_BYTES) {
        return Response.json({ error: "The image is larger than 4 MB." }, { status: 413 });
    }
    const bytes = Buffer.from(await request.arrayBuffer());
    if (bytes.length > MAX_BYTES) {
        return Response.json({ error: "The image is larger than 4 MB." }, { status: 413 });
    }
    const type = imageType(bytes);
    if (!type) {
        return Response.json({ error: "Use a JPG, PNG or WebP image." }, { status: 415 });
    }

    try {
        const db = await getDb();
        const { insertedId } = await db
            .collection("images")
            .insertOne({ type, data: new Binary(bytes), createdAt: new Date() });
        return Response.json({ url: `/api/images/${insertedId.toHexString()}` });
    } catch (error) {
        console.error("Image not saved:", error);
        return Response.json({ error: "The image was not uploaded. Try again." }, { status: 500 });
    }
}
