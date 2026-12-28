import "server-only";
import { MongoClient } from "mongodb";

// One client per server process. It is kept on globalThis so that hot reloads
// during development do not open a new connection pool each time.
export async function getDb() {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("MONGODB_URI is not set. Add it to .env.local.");

    globalThis.mongoClient ??= connect(uri).catch((error) => {
        globalThis.mongoClient = undefined;
        throw error;
    });
    const client = await globalThis.mongoClient;
    return client.db(process.env.MONGODB_DB || "sundaram");
}

async function connect(uri) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    try {
        await client.connect();
        const db = client.db(process.env.MONGODB_DB || "sundaram");
        await Promise.all([
            db.collection("enquiries").createIndex({ createdAt: -1 }),
            db.collection("rateLimits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
        ]);
        return client;
    } catch (error) {
        await client.close();
        throw error;
    }
}
