import { clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { verifyCode as verifyCodeHelper } from "../../../../lib/verification";

export async function POST(request: Request) {
  try {
    const { email, code } = await request.json();

    if (!email || typeof email !== "string" || !code || typeof code !== "string") {
      return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
    }

    const usersNs: any = (clerkClient as any).users;
    const result = await verifyCodeHelper(email, code, usersNs);
    if (result.success) {
      return NextResponse.json({ success: true });
    }
    return NextResponse.json({ success: false, message: result.message || "Verification failed" }, { status: 400 });
  } catch (err) {
    console.error("Error verifying code:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
