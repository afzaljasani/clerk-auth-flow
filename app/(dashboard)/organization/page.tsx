"use client";

import { useOrganization } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function OrganizationChoicePage() {
  const { organization, isLoaded } = useOrganization();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && organization) {
      // User already has an organization, redirect to workspace
      router.push("/workspace");
    }
  }, [organization, isLoaded, router]);

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-gray-900">Organization Setup</h1>
        <p className="text-gray-700 mb-8">
          Choose how you'd like to get started with organizations.
        </p>

        <div className="space-y-4">
          <Link
            href="/organization/create"
            className="block w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors text-center"
          >
            Create New Organization
          </Link>

          <Link
            href="/organization/join"
            className="block w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-md hover:bg-gray-300 transition-colors text-center"
          >
            Join Existing Organization
          </Link>
        </div>
      </div>
    </div>
  );
}

