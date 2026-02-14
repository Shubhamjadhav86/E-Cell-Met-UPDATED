export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import TECCommunity from '@/models/TECCommunity';

import { sendEmail, getConfirmationTemplate } from '@/lib/mailer';

export async function POST(req: NextRequest) {
    try {
        await dbConnect();

        const body = await req.json();
        const { name, email, whatsappNumber, startupName, domain, stage, message } = body;

        // Basic validation for required fields
        if (!name || !email || !whatsappNumber || !startupName || !domain || !stage || !message) {
            return NextResponse.json(
                { success: false, message: 'All fields are required' },
                { status: 400 }
            );
        }

        // Create new TEC Community entry
        const newSubmission = new TECCommunity({
            name,
            email,
            whatsappNumber,
            startupName,
            domain,
            stage,
            message,
        });

        await newSubmission.save();

        // Send Confirmation Email
        await sendEmail(
            email,
            'Application Received - TEC Community',
            getConfirmationTemplate(name, 'TEC')
        );

        return NextResponse.json({ success: true, message: 'Application submitted successfully' }, { status: 201 });
    } catch (error: any) {
        console.error('Error in TEC Community API:', error);
        return NextResponse.json(
            { success: false, message: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        await dbConnect();

        const submissions = await TECCommunity.find({}).sort({ createdAt: -1 });

        return NextResponse.json(submissions, { status: 200 });
    } catch (error: any) {
        console.error('Error fetching TEC Community submissions:', error);
        return NextResponse.json(
            { success: false, message: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
