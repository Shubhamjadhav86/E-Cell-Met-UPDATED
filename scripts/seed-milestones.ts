

import dotenv from 'dotenv';
import path from 'path';

// Load .env.local before imports that might use env vars
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

import dbConnect from '../src/lib/db';
import Milestone from '../src/models/Milestone';
import { MILESTONES } from '../src/data/milestones';


const seedMilestones = async () => {
    // loadEnv() removed as we use dotenv.config()

    console.log('🚀 Starting Milestone Seed...');

    if (!process.env.MONGODB_URI) {
        console.error('❌ MONGODB_URI is not defined in environment variables.');
        process.exit(1);
    }

    try {
        await dbConnect();
        console.log('✅ Connected to MongoDB');

        let createdCount = 0;
        let updatedCount = 0;

        for (const milestone of MILESTONES) {
            // Map static data to schema
            // static: year, title, description, details(?), images, themeColor
            // schema: title, year, shortDescription, longDescription, coverImage, images, themeColor

            const seedData = {
                title: milestone.title,
                year: milestone.year,
                shortDescription: milestone.description,
                longDescription: milestone.details?.fullDescription || '',
                coverImage: milestone.images[0] || '',
                images: milestone.images,
                themeColor: milestone.themeColor || '#dc2626',
            };

            // Upsert: Match by title and year to avoid duplicates
            // We use findOneAndUpdate with upsert: true
            const result = await Milestone.updateOne(
                { title: seedData.title, year: seedData.year },
                { $set: seedData },
                { upsert: true }
            );

            if (result.upsertedCount > 0) {
                createdCount++;
            } else if (result.modifiedCount > 0) {
                updatedCount++;
            }
        }

        console.log(`🎉 Seeding Complete!`);
        console.log(`   - Created: ${createdCount}`);
        console.log(`   - Updated: ${updatedCount}`);
        console.log(`   - Total: ${MILESTONES.length}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedMilestones();
