import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { email, organizationId } = await request.json();

    if (!email || !organizationId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create organization invitation
    await clerkClient.organizations.createOrganizationInvitation({
      organizationId,
      emailAddress: email,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error creating invitation:", error);
    
    // Handle specific Clerk errors
    if (error.errors) {
      return NextResponse.json(
        { error: error.errors[0]?.message || "Failed to send invitation" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

