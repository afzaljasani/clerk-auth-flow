"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function VerifyEmailPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const searchParams = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "");
  const from = searchParams.get("from");
  const [emailSent, setEmailSent] = useState(false);
  const [emailToSend, setEmailToSend] = useState("");
  const [sendLoading, setSendLoading] = useState(false);
  const [code, setCode] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [verifySuccess, setVerifySuccess] = useState(false);
  const [codeSent, setCodeSent] = useState(false);

  useEffect(() => {
    if (isLoaded && user) {
      const emailAddress = user.emailAddresses[0];

      // Check if email is verified
      if (emailAddress?.verification?.status === "verified") {
        // Redirect to profile completion
        router.push("/complete-profile");
        return;
      }

      // Automatically send verification code when page loads
      if (!codeSent && emailAddress) {
        emailAddress.prepareVerification({ strategy: "email_code" })
          .then(() => {
            setCodeSent(true);
            console.log("Verification code sent automatically");
          })
          .catch((err) => {
            console.error("Error sending initial verification code:", err);
          });
      }
    }
  }, [user, isLoaded, router, codeSent]);

  const handleVerifyCode = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setVerifyError(null);
    setVerifySuccess(false);

    if (!user) {
      setVerifyError("User not found. Please sign up first.");
      return;
    }

    const emailResource = user.emailAddresses[0];
    if (!emailResource) {
      setVerifyError("No email address found on your account.");
      return;
    }

    if (!code.trim()) {
      setVerifyError("Please enter the verification code.");
      return;
    }

    setVerifying(true);
    try {
      const updated = await emailResource.attemptVerification({ code: code.trim() });

      if (updated?.verification?.status === "verified") {
        setVerifySuccess(true);
        // Small delay to let user see success, then proceed
        setTimeout(() => {
          router.push("/complete-profile");
        }, 700);
      } else {
        setVerifyError("Verification failed. Please check the code and try again.");
      }
    } catch (err: any) {
      console.error("Error attempting verification:", err);
      setVerifyError(err?.message || "Failed to verify code.");
    } finally {
      setVerifying(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
          <p className="text-gray-600 mb-4">It looks like you're not signed in on this device. You can request a verification code for your email to verify on this device.</p>

          <div className="space-y-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={emailToSend}
              onChange={(e) => setEmailToSend(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />

            <button
              onClick={async () => {
                setVerifyError(null);
                if (!emailToSend || !emailToSend.includes("@")) {
                  setVerifyError("Please enter a valid email address.");
                  return;
                }
                setSendLoading(true);
                try {
                  const res = await fetch(`/api/verification/send-code`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: emailToSend.trim() }),
                  });
                  const json = await res.json();
                  if (res.ok && json.success) {
                    setEmailSent(true);
                    alert("If an account exists for that email, a verification code has been sent.");
                  } else {
                    setVerifyError(json?.error || json?.message || "Failed to send code.");
                  }
                } catch (err) {
                  console.error(err);
                  setVerifyError("Failed to send code. Please try again.");
                } finally {
                  setSendLoading(false);
                }
              }}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
              disabled={sendLoading}
            >
              {sendLoading ? "Sending..." : "Send verification code"}
            </button>
          </div>

          <div className="mt-6">
            <p className="text-sm text-gray-500 mb-2">Or go back to</p>
            <button
              onClick={() => router.push("/sign-up")}
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    );
  }

  const emailAddress = user.emailAddresses[0]?.emailAddress;

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4">Verify your email</h1>
        <p className="text-gray-600 mb-6">
          We've sent a verification code to{" "}
          <strong>{emailAddress}</strong>
        </p>

        {verifySuccess && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md text-sm text-green-800">
            Email verified successfully! Redirecting...
          </div>
        )}

        {verifyError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-800">
            {verifyError}
          </div>
        )}

        <form onSubmit={handleVerifyCode} className="space-y-4">
          <div>
            <label
              htmlFor="code"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Verification Code
            </label>
            <input
              type="text"
              id="code"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter 6-digit code"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={6}
              autoComplete="one-time-code"
            />
          </div>

          <button
            type="submit"
            disabled={verifying || !code.trim()}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {verifying ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-2">Didn't receive the code?</p>
          <button
            onClick={async () => {
              try {
                await user.emailAddresses[0]?.prepareVerification({ strategy: "email_code" });
                setCodeSent(true);
                setVerifyError(null);
                alert("A new verification code has been sent to your email!");
              } catch (error) {
                console.error("Error resending verification:", error);
                setVerifyError("Failed to resend code. Please try again.");
              }
            }}
            className="text-blue-600 hover:text-blue-800 underline text-sm"
          >
            Resend verification code
          </button>
        </div>
      </div>
    </div>
  );
}

