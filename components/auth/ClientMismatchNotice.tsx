"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ClientMismatchNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const status = params.get("__clerk_status");
      if (status === "client_mismatch") {
        // Temporary diagnostic logging for client_mismatch issues
        try {
          const debug = {
            href: window.location.href,
            params: Object.fromEntries(params.entries()),
            cookies: document.cookie || "(no cookies)",
            userAgent: navigator.userAgent,
          };
          // eslint-disable-next-line no-console
          console.info("[ClientMismatchNotice debug]", debug);
        } catch (err) {
          // ignore
        }

        setShow(true);
      }
    } catch (err) {
      // ignore - window may not be available on server
    }
  }, []);

  if (!show) return null;

  return (
    <div className="max-w-2xl mx-auto mt-6 p-4 rounded-md bg-yellow-50 border border-yellow-200 text-sm text-yellow-900">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <h3 className="font-semibold">Verification link is invalid for this device</h3>
          <p className="mt-1 text-sm text-yellow-800">
            It looks like you opened the verification link on a different device or browser than the one where you signed up.
            You can instead verify your email on this device using a verification code.
          </p>

          <div className="mt-3 flex gap-3">
            <Link
              href="/sign-in"
              className="inline-block bg-white border border-yellow-200 text-yellow-900 py-1 px-3 rounded-md hover:bg-yellow-50 text-sm"
            >
              Sign in on this device
            </Link>

            <Link
              href="/debug/clerk-link"
              className="inline-block bg-yellow-600 text-white py-1 px-3 rounded-md hover:bg-yellow-700 text-sm"
            >
              Open diagnostics
            </Link>
          </div>
        </div>

        <div>
          <button
            onClick={() => setShow(false)}
            aria-label="Dismiss"
            className="text-yellow-900/80 hover:text-yellow-900"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
