"use client";

import { useEffect, useRef } from "react";

export default function AnalyticsTracker() {
    const fired = useRef(false);

    useEffect(() => {
        if (fired.current) return;
        fired.current = true;

        // Fire generic visit tracker (Fallback)
        try {
            fetch("/api/analytics/track", { method: "POST" });
        } catch (e) {
            // ignore
        }
    }, []);

    return null;
}
