"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";

export function DeferredAnalytics() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(() => setReady(true), { timeout: 4000 });
      return () => cancelIdleCallback(id);
    }

    const timeoutId = setTimeout(() => setReady(true), 2500);
    return () => clearTimeout(timeoutId);
  }, []);

  if (!ready) {
    return null;
  }

  return <Analytics />;
}
