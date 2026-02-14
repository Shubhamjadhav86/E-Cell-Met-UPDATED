import { NextRequest, NextResponse } from "next/server";
import connect from "@/lib/db";
import TECCommunity from "@/models/TECCommunity";
import StartupForm from "@/models/StartupForm";

// Helper to ensure connection
const ensureDb = async () => {
    try {
        await connect();
    } catch (error) {
        console.error("Database connection failed:", error);
        throw new Error("Database connection failed");
    }
};

export async function GET(req: NextRequest) {
    try {
        await ensureDb();

        const { searchParams } = new URL(req.url);
        const formType = searchParams.get("formType");

        if (!formType) {
            return NextResponse.json(
                { error: "formType query parameter is required" },
                { status: 400 }
            );
        }

        let data = [];

        if (formType === "TEC") {
            data = await TECCommunity.find().sort({ createdAt: -1 });
        } else if (formType === "STARTUP") {
            data = await StartupForm.find().sort({ createdAt: -1 });
        } else {
            return NextResponse.json(
                { error: "Invalid formType. Must be 'TEC' or 'STARTUP'" },
                { status: 400 }
            );
        }

        return NextResponse.json(data, { status: 200 });

    } catch (error) {
        console.error("Error fetching applications:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

import { sendEmail, getStatusUpdateTemplate } from '@/lib/mailer';

export async function PATCH(req: NextRequest) {
    try {
        await ensureDb();

        const body = await req.json();
        const { id, formType, status } = body;

        if (!id || !formType || !status) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        if (!['approved', 'rejected', 'pending'].includes(status)) {
            return NextResponse.json({ error: "Invalid status" }, { status: 400 });
        }

        let updatedDoc;

        if (formType === "TEC") {
            updatedDoc = await TECCommunity.findByIdAndUpdate(
                id,
                { status },
                { new: true }
            );
        } else if (formType === "STARTUP") {
            updatedDoc = await StartupForm.findByIdAndUpdate(
                id,
                { status },
                { new: true }
            );
        } else {
            return NextResponse.json({ error: "Invalid formType" }, { status: 400 });
        }

        if (!updatedDoc) {
            return NextResponse.json({ error: "Record not found" }, { status: 404 });
        }

        // Send Status Update Email
        if (updatedDoc.email && (status === 'approved' || status === 'rejected')) {
            await sendEmail(
                updatedDoc.email,
                `Application Update - ${formType === 'TEC' ? 'TEC Community' : 'Startup Program'}`,
                getStatusUpdateTemplate(updatedDoc.name, status, formType)
            );
        }

        return NextResponse.json(updatedDoc, { status: 200 });

    } catch (error) {
        console.error("Error updating status:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(req: NextRequest) {
    try {
        await ensureDb();

        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        const formType = searchParams.get("formType");

        if (!id || !formType) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        let deletedDoc;

        if (formType === "TEC") {
            deletedDoc = await TECCommunity.findByIdAndDelete(id);
        } else if (formType === "STARTUP") {
            deletedDoc = await StartupForm.findByIdAndDelete(id);
        } else {
            return NextResponse.json({ error: "Invalid formType" }, { status: 400 });
        }

        if (!deletedDoc) {
            return NextResponse.json({ error: "Record not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Successfully deleted" }, { status: 200 });

    } catch (error) {
        console.error("Error deleting application:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
