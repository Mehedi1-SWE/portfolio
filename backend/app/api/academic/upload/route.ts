
import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { requireAdmin } from "@/lib/adminAuth";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_REQUEST_SIZE = MAX_FILE_SIZE + 1024 * 1024;

const ALLOWED_TYPES = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
]);

function validateFileSignature(
  bytes: Uint8Array,
  mimeType: string
): boolean {
  if (mimeType === "application/pdf") {
    return (
      bytes.length >= 5 &&
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46 &&
      bytes[4] === 0x2d
    );
  }

  if (mimeType === "image/png") {
    const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

    return (
      bytes.length >= 8 &&
      signature.every((value, index) => bytes[index] === value)
    );
  }

  if (mimeType === "image/jpeg") {
    return (
      bytes.length >= 3 &&
      bytes[0] === 0xff &&
      bytes[1] === 0xd8 &&
      bytes[2] === 0xff
    );
  }

  if (mimeType === "image/webp") {
    return (
      bytes.length >= 12 &&
      String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
    );
  }

  return false;
}

export async function POST(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;

  const contentLength = Number(
    request.headers.get("content-length") || 0
  );

  if (contentLength > MAX_REQUEST_SIZE) {
    return NextResponse.json(
      { error: "Request is too large. Maximum file size is 10 MB." },
      { status: 413 }
    );
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      {
        error:
          "File storage is not configured. Add Cloudinary credentials to the backend environment.",
      },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Choose a file to upload." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          error:
            "File must be larger than 0 bytes and no bigger than 10 MB.",
        },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only PDF, PNG, JPG and WEBP files are supported." },
        { status: 415 }
      );
    }

    const fileBytes = new Uint8Array(await file.arrayBuffer());

    if (!validateFileSignature(fileBytes, file.type)) {
      return NextResponse.json(
        {
          error:
            "File content does not match its declared file type.",
        },
        { status: 415 }
      );
    }

    const timestamp = Math.floor(Date.now() / 1000).toString();

    const requestedFolder = formData.get("folder");
    const folder =
      requestedFolder === "cv"
        ? "portfolio/cv"
        : "portfolio/academic";

    const signatureBase = `folder=${folder}&timestamp=${timestamp}`;

    const signature = createHash("sha1")
      .update(signatureBase + apiSecret)
      .digest("hex");

    const uploadData = new FormData();

    uploadData.append("file", file);
    uploadData.append("api_key", apiKey);
    uploadData.append("timestamp", timestamp);
    uploadData.append("folder", folder);
    uploadData.append("signature", signature);

    const cloudinaryResponse = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
      {
        method: "POST",
        body: uploadData,
        cache: "no-store",
      }
    );

    const result = await cloudinaryResponse.json();

    if (
      !cloudinaryResponse.ok ||
      typeof result.secure_url !== "string"
    ) {
      console.error(
        "Cloudinary upload failed:",
        result.error?.message || "Unknown error"
      );

      return NextResponse.json(
        {
          error:
            "Cloud storage rejected the file. Check Cloudinary settings and try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        url: result.secure_url,
        publicId: result.public_id,
        format: result.format,
        bytes: result.bytes,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Academic upload API error:", error);

    return NextResponse.json(
      { error: "Unable to upload file." },
      { status: 500 }
    );
  }
}
