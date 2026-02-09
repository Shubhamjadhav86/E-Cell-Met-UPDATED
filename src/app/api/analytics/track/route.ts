
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "visit-data.json");

// Helper to get current count
function getCount() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, "utf-8");
            return JSON.parse(data).count || 0;
        }
    } catch (e) {
        // ignore error
    }
    return 0;
}

export async function POST() {
    try {
        const current = getCount();
        const newCount = current + 1;
        fs.writeFileSync(DATA_FILE, JSON.stringify({ count: newCount }));
        return NextResponse.json({ success: true, count: newCount });
    } catch (e) {
        return NextResponse.json({ success: false }, { status: 500 });
    }
}
