"use client";

import { useOrganization, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function WorkspacePage() {
  const { organization, isLoaded: orgLoaded } = useOrganization();
  const { user, isLoaded: userLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (userLoaded && user) {
      // Check if profile is complete
      const metadata = user.publicMetadata as {
        birthDate?: string;
        city?: string;
        state?: string;
      };

      if (!metadata.birthDate || !metadata.city || !metadata.state) {
        router.push("/complete-profile");
        return;
      }
    }

    if (orgLoaded && !organization) {
      router.push("/organization");
    }
  }, [user, userLoaded, organization, orgLoaded, router]);

  if (!userLoaded || !orgLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  const metadata = user?.publicMetadata as {
    birthDate?: string;
    city?: string;
    state?: string;
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-gray-900">Workspace</h1>
          <p className="text-gray-700">
            Welcome to {organization?.name}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* User Profile Information */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Your Profile</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium text-gray-900">{user?.emailAddresses[0]?.emailAddress}</p>
              </div>
              {metadata.birthDate && (
                <div>
                  <p className="text-sm text-gray-600">Birth Date</p>
                  <p className="font-medium text-gray-900">
                    {new Date(metadata.birthDate).toLocaleDateString()}
                  </p>
                </div>
              )}
              {metadata.city && metadata.state && (
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-medium text-gray-900">
                    {metadata.city}, {metadata.state}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Organization Information */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Organization</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Organization Name</p>
                <p className="font-medium text-gray-900">{organization?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Organization ID</p>
                <p className="font-medium text-xs text-gray-500">
                  {organization?.id}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Your Role</p>
                <p className="font-medium text-gray-900">
                  {organization?.memberships
                    ?.find((m) => m.publicUserData?.userId === user?.id)
                    ?.role || "Member"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="font-semibold text-green-800 mb-2">
            🎉 Setup Complete!
          </h3>
          <p className="text-green-700 text-sm">
            You've successfully completed the authentication flow. Your profile
            is set up and you're part of an organization.
          </p>
        </div>
      </div>
    </div>
  );
}

