import { NextRequest, NextResponse } from "next/server";
import connect from "@/lib/db";
import TECCommunity from "@/models/TECCommunity";
import StartupForm from "@/models/StartupForm";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    try {
        await connect();

        const today = new Date();
        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 6);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        // Parallel execution of optimized queries
        const [
            totalTec,
            totalStartup,
            pendingTec,
            pendingStartup,
            approvedTec,
            approvedStartup,
            rejectedTec,
            rejectedStartup,
            tecHistory,
            startupHistory
        ] = await Promise.all([
            TECCommunity.countDocuments({}),
            StartupForm.countDocuments({}),
            TECCommunity.countDocuments({ status: { $in: [null, 'pending'] } }),
            StartupForm.countDocuments({ status: { $in: [null, 'pending'] } }),
            TECCommunity.countDocuments({ status: 'approved' }),
            StartupForm.countDocuments({ status: 'approved' }),
            TECCommunity.countDocuments({ status: 'rejected' }),
            StartupForm.countDocuments({ status: 'rejected' }),
            TECCommunity.aggregate([
                { $match: { createdAt: { $gte: sevenDaysAgo } } },
                {
                    $group: {
                        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                        count: { $sum: 1 }
                    }
                }
            ]),
            StartupForm.aggregate([
                { $match: { createdAt: { $gte: sevenDaysAgo } } },
                {
                    $group: {
                        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                        count: { $sum: 1 }
                    }
                }
            ])
        ]);

        // Merge history data
        const historyMap = new Map<string, number>();

        // Initialize last 7 days with 0
        for (let i = 6; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];
            historyMap.set(dateStr, 0);
        }

        // Add actual data
        [...tecHistory, ...startupHistory].forEach((item: any) => {
            const dateStr = item._id;
            if (historyMap.has(dateStr)) {
                historyMap.set(dateStr, (historyMap.get(dateStr) || 0) + item.count);
            }
        });

        const history = Array.from(historyMap.entries()).map(([date, count]) => ({
            date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            count
        }));

        const stats = {
            totalApplications: totalTec + totalStartup,
            pendingReview: pendingTec + pendingStartup,
            approved: approvedTec + approvedStartup,
            rejected: rejectedTec + rejectedStartup,
            tecCount: totalTec,
            startupCount: totalStartup,
            history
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
