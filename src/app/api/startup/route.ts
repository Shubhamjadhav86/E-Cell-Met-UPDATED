export const dynamic = "force-dynamic";


import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import StartupForm from '@/models/StartupForm';

import { sendEmail, getConfirmationTemplate } from '@/lib/mailer';

export async function POST(req: NextRequest) {
    try {
        await dbConnect();

        const body = await req.json();
        const { name, email, phone, startupName, stage, domain, website, idea, images } = body;

        // Basic validation for required fields as requested
        if (!name || !email || !startupName) {
            return NextResponse.json(
                { success: false, message: 'Missing required fields: name, email, or startupName' },
                { status: 400 }
            );
        }

        // Create new startup entry
        const newStartup = new StartupForm({
            name,
            email,
            phone,
            startupName,
            stage,
            domain,
            website,
            idea,
            images: images || [],
        });

        await newStartup.save();

        // Send Confirmation Email
        await sendEmail(
            email,
            'Application Received - Startup Program',
            getConfirmationTemplate(name, 'STARTUP')
        );

        return NextResponse.json({ success: true }, { status: 201 });
    } catch (error: any) {
        console.error('Error in startup registration API:', error);
        return NextResponse.json(
            { success: false, message: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
export async function GET() {
    try {
        await dbConnect();

        const startups = await StartupForm.find({}).sort({ createdAt: -1 });

        return NextResponse.json(startups, { status: 200 });
    } catch (error: any) {
        console.error('Error fetching startups:', error);
        return NextResponse.json(
            { success: false, message: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
