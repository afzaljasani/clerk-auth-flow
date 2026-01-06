import { clerkClient } from "@clerk/nextjs/server";

export async function updateUserMetadata(
  userId: string,
  metadata: {
    birthDate?: string;
    city?: string;
    state?: string;
  }
) {
  try {
    await clerkClient.users.updateUserMetadata(userId, {
      publicMetadata: metadata,
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating user metadata:", error);
    return { success: false, error };
  }
}

export async function getUserMetadata(userId: string) {
  try {
    const user = await clerkClient.users.getUser(userId);
    return user.publicMetadata;
  } catch (error) {
    console.error("Error fetching user metadata:", error);
    return null;
  }
}

