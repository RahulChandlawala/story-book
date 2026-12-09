"use client";

import { useEffect, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

/**
 * Registers the service worker (production only: in development it would
 * keep serving old pages) and tells the reader when they are offline.
 */
export function OfflineSupport({ message }: { message: string }) {
  const offline = useSyncExternalStore(
    subscribe,
    () => !navigator.onLine,
    () => false,
  );

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    // After load, so it never competes with the first paint.
    const register = () => void navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" });
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  if (!offline) return null;
  return (
    <p
      role="status"
      className="label fixed bottom-4 left-1/2 z-[60] w-max max-w-[92vw] -translate-x-1/2 rounded-full border border-gold/30 bg-night/90 px-5 py-3 text-center text-bone-soft shadow-[0_10px_40px_-10px_rgb(0_0_0/0.6)] backdrop-blur-xl"
    >
      {message}
    </p>
  );
}
