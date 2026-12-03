
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  trackPageView,
  trackHeartbeat,
} from "@/lib/analytics";

export default function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    let activeSeconds = 0;
    let lastUpdate = Date.now();

    const isActive = () =>
      document.visibilityState === "visible" &&
      document.hasFocus();

    trackPageView(pathname);

    const heartbeat = () => {
      if (!isActive()) {
        lastUpdate = Date.now();
        return;
      }

      const now = Date.now();
      const elapsed = Math.floor((now - lastUpdate) / 1000);
      lastUpdate = now;

      if (elapsed > 0) {
        activeSeconds += elapsed;
        void trackHeartbeat(pathname, elapsed);
      }
    };

    const interval = window.setInterval(heartbeat, 15000);

    const handleVisibilityChange = () => {
      heartbeat();
      lastUpdate = Date.now();
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    window.addEventListener("focus", handleVisibilityChange);
    window.addEventListener("blur", handleVisibilityChange);

    return () => {
      heartbeat();
      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      window.removeEventListener("focus", handleVisibilityChange);
      window.removeEventListener("blur", handleVisibilityChange);
    };
  }, [pathname]);

  return null;
}
