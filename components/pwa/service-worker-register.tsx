"use client";

import { useEffect } from "react";

async function unregisterDevServiceWorkers() {
  if (!("serviceWorker" in navigator)) return;
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(registrations.map((r) => r.unregister()));
  if ("caches" in window) {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
  }
}

/**
 * Production: register offline shell SW.
 * Development: unregister any SW/caches so stale chunks (e.g. framer-motion HMR)
 * are not served after dependency graph changes.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV !== "production") {
      void unregisterDevServiceWorkers();
      return;
    }

    const t = window.setTimeout(() => {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .catch(() => undefined);
    }, 0);

    return () => window.clearTimeout(t);
  }, []);

  return null;
}