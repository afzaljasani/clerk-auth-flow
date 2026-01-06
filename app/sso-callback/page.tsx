"use client";

import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";

export default function SSOCallbackPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center">
        <AuthenticateWithRedirectCallback
          afterSignInUrl="/complete-profile"
          afterSignUpUrl="/complete-profile"
        />
        <p className="mt-4 text-sm text-gray-600">
          Completing authentication...
        </p>
      </div>
    </div>
  );
}

