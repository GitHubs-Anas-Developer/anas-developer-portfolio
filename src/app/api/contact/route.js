import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

// Simple in-memory rate limiter per IP (max 5 requests per 10 minutes)
const rateLimitMap = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip) {
  const now = Date.now();

  if (rateLimitMap.size > 200) {
    for (const [key, value] of rateLimitMap.entries()) {
      if (now - value.windowStart > WINDOW_MS) {
        rateLimitMap.delete(key);
      }
    }
  }

  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    rateLimitMap.set(ip, { windowStart: now, count: 1 });
    return false;
  }

  if (entry.count >= MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many inquiries sent recently. Please wait a few minutes or message on WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot & timing spam protection
    const honeypot = typeof body?.website === "string" ? body.website.trim() : "";
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam check failed." },
        { status: 400 }
      );
    }

    const startedAt = Number(body?.startedAt);
    if (Number.isFinite(startedAt) && Date.now() - startedAt < 1200) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment before submitting the form." },
        { status: 400 }
      );
    }

    const fullName =
      typeof body?.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const whatsapp =
      typeof body?.whatsapp === "string" ? body.whatsapp.trim() : "";
    const businessName =
      typeof body?.businessName === "string" ? body.businessName.trim() : "";
    const service =
      typeof body?.service === "string"
        ? body.service.trim()
        : "General Inquiry";
    const budget =
      typeof body?.budget === "string" ? body.budget.trim() : "Not specified";
    const description =
      typeof body?.description === "string" ? body.description.trim() : "";

    if (fullName.length < 2 || fullName.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(whatsapp)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid WhatsApp / phone number." },
        { status: 400 }
      );
    }

    if (description.length < 10 || description.length > 3000) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Please include a project description (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    const submission = {
      fullName,
      email,
      whatsapp,
      businessName: businessName || "N/A",
      service,
      budget,
      description,
      recipientEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "anasfsdeveloper",
      receivedAt: new Date().toISOString(),
    };

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Unable to forward your inquiry right now. Please try again or contact via WhatsApp.",
          },
          { status: 502 }
        );
      }
    } else {
      console.info("[Portfolio Project Inquiry]", submission);
    }

    return NextResponse.json(
      {
        ok: true,
        message: `Thank you, ${fullName}! Your inquiry for "${service}" has been received.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
