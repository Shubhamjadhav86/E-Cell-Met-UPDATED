import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Milestone from '@/models/Milestone';

export async function GET() {
    try {
        await dbConnect();

        const milestones = await Milestone.find({}).limit(10).lean();

        return NextResponse.json({
            success: true,
            message: 'Connected to MongoDB successfully',
            count: milestones.length,
            data: milestones,
        });
    } catch (error: any) {
        return NextResponse.json(
            {
                success: false,
                message: 'Failed to connect to MongoDB',
                error: error.message,
            },
            { status: 500 }
        );
    }
}
