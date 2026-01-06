import { clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { sendVerificationCode } from "../../../../lib/verification";

// Very small in-memory rate limiter for demo purposes
const sendCodeAttempts: Record<string, { count: number; firstTs: number }> = {};
const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_PER_WINDOW = 5;

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Missing or invalid email" }, { status: 400 });
    }

    // basic rate limit per email
    const key = `send_code:${email}`;
    const now = Date.now();
    const entry = sendCodeAttempts[key] || { count: 0, firstTs: now };
    if (now - entry.firstTs > WINDOW_MS) {
      entry.count = 0;
      entry.firstTs = now;
    }
    entry.count += 1;
    sendCodeAttempts[key] = entry;
    if (entry.count > MAX_PER_WINDOW) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    // Delegate core behavior to a testable helper
    const usersNs: any = (clerkClient as any).users;
    const result = await sendVerificationCode(email, usersNs);
    return NextResponse.json(result);
  } catch (err) {
    console.error("Error sending verification code:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
