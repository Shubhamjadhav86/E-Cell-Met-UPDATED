export const revalidate = 3600;

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Milestone from '@/models/Milestone';

export async function GET() {
    try {
        console.log("Connecting to database for milestones...");
        await dbConnect();
        console.log("Database connected.");

        // Fetch all milestones and sort by year (assuming year is string like "2013", etc.)
        // Sorting ascending (oldest first)
        const milestones = await Milestone.find({}).sort({ year: 1 });
        console.log(`Fetched ${milestones.length} milestones from DB.`);

        return NextResponse.json(milestones, { status: 200 });
    } catch (error: any) {
        console.error('Error fetching milestones:', error);
        return NextResponse.json(
            { success: false, message: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
