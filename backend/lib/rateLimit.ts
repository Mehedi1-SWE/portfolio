
import { createHash } from "node:crypto";
import mongoose from "mongoose";
import { connectMongoDB } from "@/lib/mongodb";

let indexPromise: Promise<string> | undefined;

export async function checkRateLimit(
    scope: string,
    clientIp: string,
    limit: number,
    windowMs: number
) {
    await connectMongoDB();

    const collection = mongoose.connection.collection("api_rate_limits");

    indexPromise ??= collection.createIndex(
        { expiresAt: 1 },
        { expireAfterSeconds: 0 }
    );

    await indexPromise;

    const now = Date.now();
    const bucket = Math.floor(now / windowMs);

    const hash = createHash("sha256")
        .update(`${scope}:${clientIp}:${bucket}`)
        .digest("hex");

    const id = new mongoose.Types.ObjectId(hash.slice(0, 24));

    await collection.updateOne(
        { _id: id },
        {
            $inc: { count: 1 },
            $setOnInsert: {
                expiresAt: new Date((bucket + 1) * windowMs),
            },
        },
        { upsert: true }
    );

    const record = await collection.findOne({ _id: id });
    const count = Number(record?.count ?? 0);

    return {
        allowed: count <= limit,
        retryAfterSeconds: Math.max(
            1,
            Math.ceil(((bucket + 1) * windowMs - now) / 1000)
        ),
    };
}

export function getClientIp(request: Request) {
    return (
        request.headers.get("x-real-ip")?.trim() ||
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
        "unknown"
    );
}
