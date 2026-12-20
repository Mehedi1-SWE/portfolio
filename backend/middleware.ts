
import { NextRequest, NextResponse } from "next/server";

const allowedMethods = "GET, POST, PATCH, DELETE, OPTIONS";
const allowedHeaders = "Content-Type, Authorization";

export function middleware(request: NextRequest) {
  const origin = request.headers.get("origin");
  const configuredOrigin = process.env.FRONTEND_ORIGIN;

  const allowedOrigin =
    configuredOrigin &&
      origin &&
      origin === configuredOrigin
      ? origin
      : "";

  if (request.method === "OPTIONS") {
    if (!allowedOrigin) {
      return new NextResponse(null, { status: 403 });
    }

    const response = new NextResponse(null, { status: 204 });

    response.headers.set("Access-Control-Allow-Origin", allowedOrigin);
    response.headers.set("Access-Control-Allow-Methods", allowedMethods);
    response.headers.set("Access-Control-Allow-Headers", allowedHeaders);
    response.headers.set("Vary", "Origin");

    return response;
  }

  const response = NextResponse.next();

  response.headers.set("Vary", "Origin");

  if (allowedOrigin) {
    response.headers.set("Access-Control-Allow-Origin", allowedOrigin);
    response.headers.set("Access-Control-Allow-Methods", allowedMethods);
    response.headers.set("Access-Control-Allow-Headers", allowedHeaders);
  }

  return response;
}

export const config = {
  matcher: ["/api/:path*"],
};
