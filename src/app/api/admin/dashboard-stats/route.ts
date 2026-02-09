import { NextRequest, NextResponse } from "next/server";
import connect from "@/lib/db";
import TECCommunity from "@/models/TECCommunity";
import StartupForm from "@/models/StartupForm";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    try {
        await connect();

        // Fetch all documents with createdAt
        const [tecApps, startupApps] = await Promise.all([
            TECCommunity.find({}, 'status createdAt'),
            StartupForm.find({}, 'status createdAt'),
        ]);

        const allApps = [...tecApps, ...startupApps];

        // Process history (Last 7 days)
        const historyMap = new Map();
        const today = new Date();

        // Initialize last 7 days with 0
        for (let i = 6; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const dateStr = d.toISOString().split('T')[0]; // YYYY-MM-DD
            historyMap.set(dateStr, 0);
        }

        // Fill with actual data
        allApps.forEach(app => {
            if (app.createdAt) {
                const dateStr = new Date(app.createdAt).toISOString().split('T')[0];
                if (historyMap.has(dateStr)) {
                    historyMap.set(dateStr, historyMap.get(dateStr) + 1);
                }
            }
        });

        const history = Array.from(historyMap.entries()).map(([date, count]) => ({
            date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            count
        }));

        const stats = {
            totalApplications: allApps.length,
            pendingReview: allApps.filter(app => !app.status || app.status === 'pending').length,
            approved: allApps.filter(app => app.status === 'approved').length,
            rejected: allApps.filter(app => app.status === 'rejected').length,
            tecCount: tecApps.length,
            startupCount: startupApps.length,
            history // Add history for line graph
        };

        return NextResponse.json(stats, { status: 200 });

    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
