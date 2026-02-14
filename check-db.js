// Quick script to check milestone data from DB
const mongoose = require('mongoose');
const fs = require('fs');

const MONGODB_URI = 'mongodb+srv://ecell:ecell2025DB@cluster0.pnek51j.mongodb.net/EcellDB';

let output = '';

async function checkMilestones() {
    try {
        output += '🔌 Connecting to MongoDB Atlas...\n';
        await mongoose.connect(MONGODB_URI);
        output += '✅ Connected to database: EcellDB\n\n';

        // Get the milestones collection
        const db = mongoose.connection.db;
        const collection = db.collection('milestones');

        // Count documents
        const count = await collection.countDocuments();
        output += `📊 Total milestones in database: ${count}\n\n`;

        if (count > 0) {
            // Fetch all milestones
            const milestones = await collection.find({}).limit(5).toArray();
            output += '📝 Sample milestones (first 5):\n';
            milestones.forEach((m, i) => {
                output += `\n${i + 1}. Year: ${m.year}\n`;
                output += `   Title: ${m.title}\n`;
                output += `   ID: ${m.id || m._id}\n`;
            });
        } else {
            output += '❌ Database is EMPTY - No milestones found!\n';
            output += '📁 Fallback static data will be used.\n';
        }

        await mongoose.disconnect();
        output += '\n✅ Disconnected from database\n';

        // Write to file
        fs.writeFileSync('db-check-result.txt', output);
        console.log(output);
    } catch (error) {
        output += `❌ Error: ${error.message}\n`;
        fs.writeFileSync('db-check-result.txt', output);
        console.error(output);
    }
}

checkMilestones();
