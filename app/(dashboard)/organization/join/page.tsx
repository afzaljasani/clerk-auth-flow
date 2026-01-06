"use client";

import { useOrganizationList } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function JoinOrganizationPage() {
  const { setActive, userMemberships } = useOrganizationList({
    userMemberships: {
      infinite: true,
    },
  });
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  const handleJoin = async (organizationId: string) => {
    setLoading(organizationId);
    try {
      await setActive({ organization: organizationId });
      router.push("/workspace");
    } catch (error) {
      console.error("Error joining organization:", error);
      alert("Failed to join organization. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  const availableOrgs = userMemberships?.data?.filter(
    (membership) => membership.organization.name
  );

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-gray-900">Join Organization</h1>
        <p className="text-gray-700 mb-6">
          Select an organization to join or wait for an invitation.
        </p>

        {availableOrgs && availableOrgs.length > 0 ? (
          <div className="space-y-3">
            {availableOrgs.map((membership) => (
              <button
                key={membership.organization.id}
                onClick={() => handleJoin(membership.organization.id)}
                disabled={loading === membership.organization.id}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left"
              >
                <div className="font-medium">
                  {membership.organization.name}
                </div>
                <div className="text-sm text-gray-600">
                  {loading === membership.organization.id
                    ? "Joining..."
                    : "Click to join"}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">
              No organizations available to join.
            </p>
            <p className="text-sm text-gray-500">
              You can create a new organization or wait for an invitation.
            </p>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-4">
            Have an invitation code?
          </p>
          <p className="text-xs text-gray-500">
            Invitation codes are typically sent via email. Contact your
            organization administrator for access.
          </p>
        </div>
      </div>
    </div>
  );
}

