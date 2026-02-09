import { NextResponse } from 'next/server';
import { BetaAnalyticsDataClient } from '@google-analytics/data';

export async function GET() {
    const propertyId = process.env.GA_PROPERTY_ID;
    const clientEmail = process.env.GA_CLIENT_EMAIL;
    // Fix newlines in private key if they are escaped as string literals
    const privateKey = process.env.GA_PRIVATE_KEY?.replace(/\\n/g, '\n');

    if (!propertyId || !clientEmail || !privateKey) {
        console.log("Analytics: Credentials missing in env vars.");
        return NextResponse.json({
            totalVisits: 0,
            error: "Analytics credentials not configured"
        }, { status: 200 });
    }

    try {
        const analyticsDataClient = new BetaAnalyticsDataClient({
            credentials: {
                client_email: clientEmail,
                private_key: privateKey,
            },
        });

        const [response] = await analyticsDataClient.runReport({
            property: `properties/${propertyId}`,
            dateRanges: [
                {
                    startDate: '2023-01-01', // Start from beginning of year or launch
                    endDate: 'today',
                },
            ],
            dimensions: [],
            metrics: [
                {
                    name: 'activeUsers', // Using activeUsers as a proxy for "Total Visits" unique
                },
            ],
        });

        // Extract the value safely
        const totalVisits = response.rows?.[0]?.metricValues?.[0]?.value || 0;

        return NextResponse.json({ totalVisits: parseInt(totalVisits as string, 10) });

    } catch (error) {
        console.error("Analytics Fetch Error:", error);
        // Return 0 on error to allow graceful degradation
        return NextResponse.json({ totalVisits: 0, error: "Failed to fetch analytics" }, { status: 200 });
    }
}
