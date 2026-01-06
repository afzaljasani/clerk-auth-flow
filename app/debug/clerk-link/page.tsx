"use client";

import { useEffect, useState } from "react";

export default function DebugClerkLink() {
  const [params, setParams] = useState<Record<string, string>>({});
  const [cookies, setCookies] = useState<string>("");

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const obj: Record<string, string> = {};
      sp.forEach((v, k) => (obj[k] = v));
      setParams(obj);
      setCookies(document.cookie || "(no cookies)");
      try {
        // also include some environment info helpful for debugging
        const info = {
          href: window.location.href,
          userAgent: navigator.userAgent,
          localStorageKeys: Object.keys(window.localStorage || {}),
        };
        // eslint-disable-next-line no-console
        console.info("/debug/clerk-link info", { params: obj, cookies: document.cookie, info });
      } catch (err) {
        // ignore
      }
    } catch (err) {
      setParams({ error: "failed to read params" });
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Clerk link debug</h1>
      <p className="mb-4 text-sm text-gray-600">This page helps inspect the query params and cookies when a verification link is clicked.</p>

      <div className="mb-4">
        <h2 className="font-semibold">Query params</h2>
        <pre className="bg-gray-100 p-4 rounded-md mt-2 overflow-auto">{JSON.stringify(params, null, 2)}</pre>
      </div>

      <div>
        <h2 className="font-semibold">Cookies</h2>
        <pre className="bg-gray-100 p-4 rounded-md mt-2 overflow-auto">{cookies}</pre>
      </div>
    </div>
  );
}
