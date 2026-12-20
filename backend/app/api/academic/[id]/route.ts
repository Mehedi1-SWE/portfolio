
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectMongoDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/adminAuth";
import { AcademicRecord } from "@/models/AcademicRecord";

type Context = {
  params: Promise<{ id: string }>;
};

const allowedFields = [
  "category",
  "title",
  "institution",
  "course",
  "technologies",
  "outcome",
  "issuer",
  "result",
  "date",
  "expiryDate",
  "description",
  "credentialId",
  "credentialUrl",
  "documentUrl",
  "isPublished",
  "sortOrder",
] as const;

const MAX_BODY_SIZE = 16 * 1024;

export async function PATCH(request: Request, context: Context) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  try {
    const contentLength = Number(request.headers.get("content-length") || 0);

    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: "Request body is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_SIZE) {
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
        { error: "Invalid JSON data." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid academic record data." },
        { status: 400 }
      );
    }

    const updates = Object.fromEntries(
      allowedFields
        .filter((field) =>
          Object.prototype.hasOwnProperty.call(body, field)
        )
        .map((field) => [
          field,
          (body as Record<string, unknown>)[field],
        ])
    );

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: "No valid fields provided for update." },
        { status: 400 }
      );
    }

    if (
      "title" in updates &&
      (typeof updates.title !== "string" ||
        updates.title.trim().length === 0 ||
        updates.title.length > 200)
    ) {
      return NextResponse.json(
        { error: "Invalid title." },
        { status: 400 }
      );
    }

    if (
      "category" in updates &&
      typeof updates.category !== "string"
    ) {
      return NextResponse.json(
        { error: "Invalid category." },
        { status: 400 }
      );
    }

    if (
      "technologies" in updates &&
      (!Array.isArray(updates.technologies) ||
        !updates.technologies.every(
          (item: unknown) =>
            typeof item === "string" && item.length <= 100
        ))
    ) {
      return NextResponse.json(
        { error: "Invalid technologies." },
        { status: 400 }
      );
    }

    if (
      "isPublished" in updates &&
      typeof updates.isPublished !== "boolean"
    ) {
      return NextResponse.json(
        { error: "Invalid publication status." },
        { status: 400 }
      );
    }

    if (
      "sortOrder" in updates &&
      (typeof updates.sortOrder !== "number" ||
        !Number.isFinite(updates.sortOrder))
    ) {
      return NextResponse.json(
        { error: "Invalid sort order." },
        { status: 400 }
      );
    }

    const { id } = await context.params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { error: "Invalid record ID." },
        { status: 400 }
      );
    }

    await connectMongoDB();

    const record = await AcademicRecord.findByIdAndUpdate(
      id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!record) {
      return NextResponse.json(
        { error: "Record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ record });
  } catch (error) {
    console.error("Academic PATCH API error:", error);

    return NextResponse.json(
      { error: "Unable to update academic record. Check the fields and try again." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request, context: Context) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  try {
    const { id } = await context.params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { error: "Invalid record ID." },
        { status: 400 }
      );
    }

    await connectMongoDB();

    const record = await AcademicRecord.findByIdAndDelete(id);

    if (!record) {
      return NextResponse.json(
        { error: "Record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Academic DELETE API error:", error);

    return NextResponse.json(
      { error: "Unable to delete academic record." },
      { status: 500 }
    );
  }
}
