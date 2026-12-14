import { NextRequest, NextResponse } from "next/server";
import { generateAndPublishCxAutoBlog } from "@/lib/auto-blog";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isAuthorized(req: NextRequest): boolean {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return (
      process.env.NODE_ENV !== "production" ||
      req.headers.get("x-vercel-cron") === "1"
    );
  }

  const authHeader = req.headers.get("authorization");
  const querySecret = new URL(req.url).searchParams.get("secret");
  return authHeader === `Bearer ${cronSecret}` || querySecret === cronSecret;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const customTopic = new URL(req.url).searchParams.get("topic") || undefined;
    const result = await generateAndPublishCxAutoBlog(customTopic);
    return NextResponse.json({
      success: true,
      message: "Verve Nova CX daily SEO blog published and sitemaps revalidated.",
      blog: result,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate auto blog.";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => ({}));
    const result = await generateAndPublishCxAutoBlog(
      typeof body?.topic === "string" ? body.topic : undefined
    );
    return NextResponse.json({
      success: true,
      message: "Verve Nova CX daily SEO blog published and sitemaps revalidated.",
      blog: result,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate auto blog.";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
