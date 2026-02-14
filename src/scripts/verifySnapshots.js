const mongoose = require('mongoose');

// Hardcoding URI for reliability in this script context
const uri = "mongodb+srv://ecell:ecell2025DB@cluster0.pnek51j.mongodb.net/EcellDB";

const MilestoneSchema = new mongoose.Schema({
    title: String,
    snapshots: [String]
}, { collection: 'milestones' });

const Milestone = mongoose.models.Milestone || mongoose.model('Milestone', MilestoneSchema);

async function verifyMilestones() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(uri);
        console.log('✅ Connected.');

        const allMilestones = await Milestone.find({}).sort({ year: 1 });
        const totalDocs = allMilestones.length;

        console.log(`\n--- Verification Report ---`);
        console.log(`Total Milestones Found: ${totalDocs}`);

        let withSnapshots = 0;
        let withoutSnapshots = 0;
        let emptySnapshots = 0;

        console.log(`\n--- Details ---`);
        allMilestones.forEach(m => {
            const hasField = m.snapshots !== undefined;
            const count = m.snapshots ? m.snapshots.length : 0;

            if (count > 0) withSnapshots++;
            else {
                if (hasField && count === 0) emptySnapshots++;
                else withoutSnapshots++;
                console.log(`❌ MISSING SNAPSHOTS: "${m.title}"`);
            }

            console.log(`Title: "${m.title}"`);
            console.log(`   - Snapshots Found: ${count}`);
            if (count > 0) {
                console.log(`   - First Snapshot: "${m.snapshots[0].substring(0, 50)}..."`);
            } else {
                console.log(`   - ⚠️ NO SNAPSHOTS`);
            }
        });

        console.log(`\n--- Summary ---`);
        console.log(`✅ Documents with Snapshots: ${withSnapshots}`);
        console.log(`⚠️ Documents with Empty Array: ${emptySnapshots}`);
        console.log(`❌ Documents Missing Field: ${withoutSnapshots}`);

        if (withSnapshots === 11) { // Assuming 11 is the target based on user input
            console.log(`\n✅ SUCCESS: All 11 targeted milestones have snapshots.`);
        } else {
            console.log(`\n⚠️ WARNING: Count validation failed. Expected 11, found ${withSnapshots}.`);
        }

    } catch (error) {
        console.error('❌ Verification Error:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\nDisconnected.');
    }
}

verifyMilestones();
