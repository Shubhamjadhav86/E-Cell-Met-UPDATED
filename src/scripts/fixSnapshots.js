const mongoose = require('mongoose');

// Hardcoding URI
const uri = "mongodb+srv://ecell:ecell2025DB@cluster0.pnek51j.mongodb.net/EcellDB";

const MilestoneSchema = new mongoose.Schema({
    title: String,
    snapshots: [String]
}, { collection: 'milestones' });

const Milestone = mongoose.models.Milestone || mongoose.model('Milestone', MilestoneSchema);

const fixData = [
    {
        // Using wildcard . to match any hyphen/dash character
        titleRegex: /AIR.5 Breakthrough/i,
        snapshots: [
            "Event: NEC Basic Track 23–24",
            "Date: February 2024",
            "Category: National Achievement",
            "Highlight: Secured All India Rank 5 (AIR‑5)"
        ]
    },
    {
        // Using wildcard . to match any hyphen/dash character
        titleRegex: /Runner.Up Glory/i,
        snapshots: [
            "Event: WEC Finals @ E‑Summit, KITCOEK",
            "Date: 29 April 2025",
            "Category: Competition Achievement",
            "Highlight: Runner‑Up finish among top teams from Western Maharashtra"
        ]
    }
];

async function fixSnapshots() {
    try {
        await mongoose.connect(uri);
        console.log('Connected.');

        for (const data of fixData) {
            // Log what we are trying to find to confirm
            const found = await Milestone.findOne({ title: { $regex: data.titleRegex } });
            if (found) {
                console.log(`Found: "${found.title}"`);
                const res = await Milestone.updateOne(
                    { _id: found._id },
                    { $set: { snapshots: data.snapshots } }
                );
                console.log(`Updated: ${res.modifiedCount}`);
            } else {
                console.log(`❌ Not Found for regex: ${data.titleRegex}`);
            }
        }

    } catch (error) {
        console.error(error);
    } finally {
        await mongoose.disconnect();
    }
}

fixSnapshots();
