import { clerkMiddleware, createRouteMatcher, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Define public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/verify-email(.*)",
  "/sso-callback(.*)", // OAuth callback route
]);

export default clerkMiddleware(async (auth, req) => {
  // Protect all routes except public ones
  if (!isPublicRoute(req)) {
    const { userId } = await auth();
    
    // If user is not authenticated, redirect to sign up
    if (!userId) {
      const signUpUrl = new URL("/sign-up", req.url);
      return NextResponse.redirect(signUpUrl);
    }

    try {
      // Skip non-page (API) routes from profile enforcement
      const pathname = new URL(req.url).pathname;
      if (pathname.startsWith("/api")) {
        return NextResponse.next();
      }

      // Fetch user to check profile completion (birthDate, city, state)
      const user = await clerkClient.users.getUser(userId);
      const metadata = user.publicMetadata as {
        birthDate?: string;
        city?: string;
        state?: string;
      };

      const missingProfile = !metadata?.birthDate || !metadata?.city || !metadata?.state;

      // If profile is not complete and we're not already on the profile page, redirect
      if (missingProfile && pathname !== "/complete-profile") {
        const completeUrl = new URL("/complete-profile", req.url);
        return NextResponse.redirect(completeUrl);
      }

      // If the user is trying to access the workspace but doesn't belong to any org, redirect to org choice
      if (pathname === "/workspace") {
        try {
          // Use runtime-safe access to Clerk org listing (APIs may vary by SDK version)
          const possibleGetOrgList = (clerkClient as any).organizations?.getOrganizationList || (clerkClient as any).organizations?.list || (clerkClient as any).organizations?.getOrganizationMembershipList;

          const orgs = possibleGetOrgList
            ? await possibleGetOrgList.call((clerkClient as any).organizations, { userId })
            : null;

          const orgCount = Array.isArray(orgs) ? orgs.length : (orgs?.data?.length ?? 0);

          if (orgCount === 0) {
            const orgUrl = new URL("/organization", req.url);
            return NextResponse.redirect(orgUrl);
          }
        } catch (err) {
          // If any error occurs while checking organizations, allow routing to continue
          console.error("Error checking organizations in middleware:", err);
        }
      }
    } catch (err) {
      // If anything goes wrong fetching the user, allow the request to continue
      // and surface the error client-side where appropriate.
      console.error("Middleware profile check failed:", err);
      return NextResponse.next();
    }
  }
  
  // Allow the request to proceed
  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};

