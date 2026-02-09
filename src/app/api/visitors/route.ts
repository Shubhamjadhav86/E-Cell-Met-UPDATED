import { BetaAnalyticsDataClient } from "@google-analytics/data";
import { NextResponse } from "next/server";

// 🔴 IMPORTANT: Force Node.js runtime (GA Data API needs Node)
export const runtime = "nodejs";

const client = new BetaAnalyticsDataClient({
    credentials: {
        client_email: process.env.GA_CLIENT_EMAIL,
        private_key: process.env.GA_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    },
});

export async function GET() {
    try {
        // Basic env guard
        if (
            !process.env.GA_PROPERTY_ID ||
            !process.env.GA_CLIENT_EMAIL ||
            !process.env.GA_PRIVATE_KEY
        ) {
            console.error("Analytics Error: Missing GA4 credentials");
            return NextResponse.json({
                visitors: "0",
                error: "Analytics not configured",
            });
        }

        const [response] = await client.runReport({
            property: `properties/${process.env.GA_PROPERTY_ID}`,
            dateRanges: [
                {
                    // 2015-08-14 is the standard "inception" date for GA4 properties.
                    // This query effectively says "Count everything from the dawn of time until now".
                    startDate: "2015-08-14",
                    endDate: "today",
                },
            ],
            // 'sessions': Total number of visits (including returning users)
            // 'totalUsers': Only unique visitors over the entire period
            metrics: [
                {
                    name: "sessions", // Change this to 'totalUsers' if you want unique visitors
                },
            ],
        });

        const visitors =
            response.rows?.[0]?.metricValues?.[0]?.value ?? "0";

        return NextResponse.json({ visitors });
    } catch (error: any) {
        console.error("Analytics API Error:", error?.message || error);
        return NextResponse.json({
            visitors: "0",
            error: error?.message || "Internal Analytics Error",
        });
    }
}
