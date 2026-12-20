
import { NextResponse } from "next/server";
import { createAdminSession } from "@/lib/adminAuth";
import { timingSafeEqual } from "node:crypto";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const MAX_BODY_SIZE = 4 * 1024;

export async function POST(request: Request) {
  const adminKey = process.env.ADMIN_API_KEY;

  if (!adminKey || !process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.json(
      { error: "Admin login is not configured." },
      { status: 503 }
    );
  }

  try {
    const rate = await checkRateLimit(
      "admin-login",
      getClientIp(request),
      5,
      15 * 60 * 1000
    );

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many login attempts. Please try again later." },
        {
          status: 429,
          headers: {
            "Retry-After": String(rate.retryAfterSeconds),
          },
        }
      );
    }

    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: "Request body is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: "Request body is too large." },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      typeof (body as Record<string, unknown>).key !== "string"
    ) {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    const providedKey = Buffer.from(
      (body as Record<string, string>).key
    );

    const expectedKey = Buffer.from(adminKey);

    const validKey =
      providedKey.length === expectedKey.length &&
      timingSafeEqual(providedKey, expectedKey);

    if (!validKey) {
      return NextResponse.json(
        { error: "Invalid admin key." },
        { status: 401 }
      );
    }

    const session = createAdminSession();
    const response = NextResponse.json({ success: true });

    response.cookies.set("portfolio_admin", session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      { error: "Unable to complete login." },
      { status: 500 }
    );
  }
}
