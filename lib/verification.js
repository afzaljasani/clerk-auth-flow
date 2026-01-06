// Helper functions used by verification API routes.
// Kept as plain JS so tests can run without TypeScript tooling.

export async function sendVerificationCode(email, usersNs) {
  if (!email || typeof email !== "string") {
    throw new Error("Missing or invalid email");
  }

  // Defensive checks for different SDK shapes
  let users = [];
  if (usersNs.getUserList) {
    users = await usersNs.getUserList({ emailAddress: email });
  } else if (usersNs.list) {
    users = await usersNs.list({ emailAddress: email });
  } else if (usersNs.getUsers) {
    users = await usersNs.getUsers({ emailAddress: email });
  }

  const user = users?.[0];
  if (!user) {
    // Do not leak existence
    return { success: true };
  }

  const emailResource = (user.emailAddresses || []).find((e) => e.emailAddress === email);
  if (!emailResource) {
    return { success: true };
  }

  if (typeof emailResource.prepareVerification === "function") {
    await emailResource.prepareVerification({ strategy: "email_code" });
    return { success: true };
  }

  // Last resort: try server-side verifications namespace if provided
  const verificationsNs = (usersNs.__verificationsNamespaceFallback || null);
  if (verificationsNs?.create) {
    await verificationsNs.create({ strategy: "email_code", identity: { emailAddress: email } });
    return { success: true };
  }

  return { success: true };
}

export async function verifyCode(email, code, usersNs) {
  if (!email || typeof email !== "string" || !code || typeof code !== "string") {
    throw new Error("Missing or invalid fields");
  }

  let users = [];
  if (usersNs.getUserList) {
    users = await usersNs.getUserList({ emailAddress: email });
  } else if (usersNs.list) {
    users = await usersNs.list({ emailAddress: email });
  }

  const user = users?.[0];
  if (!user) {
    return { success: false, message: "Verification failed" };
  }

  const emailResource = (user.emailAddresses || []).find((e) => e.emailAddress === email);
  if (!emailResource) {
    return { success: false, message: "Verification failed" };
  }

  if (typeof emailResource.attemptVerification === "function") {
    const updated = await emailResource.attemptVerification({ code: code.trim() });
    if (updated?.verification?.status === "verified") {
      return { success: true };
    }
    return { success: false, message: "Invalid code" };
  }

  return { success: false, message: "Verification not supported server-side" };
}
