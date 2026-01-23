import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export const dynamic = 'force-dynamic';

const ALLOWED_FORMATS = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_IMAGES = 10;
const UPLOAD_DIR = join(process.cwd(), 'public', 'uploads', 'startups');

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const files = formData.getAll('files') as File[];

        if (!files || files.length === 0) {
            return NextResponse.json(
                { success: false, message: 'No files provided' },
                { status: 400 }
            );
        }

        if (files.length > MAX_IMAGES) {
            return NextResponse.json(
                { success: false, message: `Maximum ${MAX_IMAGES} images allowed` },
                { status: 400 }
            );
        }

        // Ensure upload directory exists
        if (!existsSync(UPLOAD_DIR)) {
            await mkdir(UPLOAD_DIR, { recursive: true });
        }

        const uploadedImages: string[] = [];

        for (const file of files) {
            // Validate file type
            if (!ALLOWED_FORMATS.includes(file.type)) {
                return NextResponse.json(
                    { success: false, message: `Invalid file format: ${file.name}. Only JPG, PNG, and WebP are allowed.` },
                    { status: 400 }
                );
            }

            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);

            // Generate unique filename
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            const extension = file.name.split('.').pop();
            const filename = `${uniqueSuffix}.${extension}`;
            const path = join(UPLOAD_DIR, filename);

            await writeFile(path, buffer);
            uploadedImages.push(`/uploads/startups/${filename}`);
        }

        return NextResponse.json({
            success: true,
            images: uploadedImages
        }, { status: 201 });

    } catch (error: any) {
        console.error('Error uploading images:', error);
        return NextResponse.json(
            { success: false, message: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
