import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const target = request.nextUrl.searchParams.get("url") ?? "https://example.com";
  const response = await fetch(target);
  const body = await response.text();

  return new NextResponse(body.slice(0, 4000), {
    headers: {
      "content-type": response.headers.get("content-type") ?? "text/plain"
    }
  });
}
