const mongoose = require('mongoose');

// Hardcoding URI
const uri = "mongodb+srv://ecell:ecell2025DB@cluster0.pnek51j.mongodb.net/EcellDB";

const MilestoneSchema = new mongoose.Schema({
    title: String,
    year: String,
    snapshots: [String]
}, { collection: 'milestones' });

const Milestone = mongoose.models.Milestone || mongoose.model('Milestone', MilestoneSchema);

async function verifySpecific() {
    try {
        await mongoose.connect(uri);
        console.log('Connected to MongoDB.\n');

        const allMilestones = await Milestone.find({});

        // Target Milestones
        const spark = allMilestones.find(m => /Spark Ignites/i.test(m.title));
        const champions = allMilestones.find(m => /Crowned Champions/i.test(m.title));

        if (!spark) console.log("❌ 'The Spark Ignites' NOT FOUND");
        if (!champions) console.log("❌ 'Crowned Champions' NOT FOUND");

        if (spark && champions) {
            // 1. Verify Data
            console.log(`--- VERIFICATION FOR: "${spark.title}" ---`);
            console.log(`Year: ${spark.year}`);
            console.log(`Snapshots (${spark.snapshots.length}):`);
            console.log(JSON.stringify(spark.snapshots, null, 2));

            console.log(`\n--- VERIFICATION FOR: "${champions.title}" ---`);
            console.log(`Year: ${champions.year}`);
            console.log(`Snapshots (${champions.snapshots.length}):`);
            console.log(JSON.stringify(champions.snapshots, null, 2));

            // 2. Verify Uniqueness
            console.log(`\n--- UNIQUENESS CHECK ---`);

            const sparkJson = JSON.stringify(spark.snapshots);
            const championsJson = JSON.stringify(champions.snapshots);

            let sparkDuplicates = 0;
            let championsDuplicates = 0;

            allMilestones.forEach(m => {
                const currentJson = JSON.stringify(m.snapshots);
                if (m._id.toString() !== spark._id.toString() && currentJson === sparkJson) {
                    console.log(`❌ DUPLICATE FOUND: "${m.title}" has same snapshots as Spark Ignites!`);
                    sparkDuplicates++;
                }
                if (m._id.toString() !== champions._id.toString() && currentJson === championsJson) {
                    console.log(`❌ DUPLICATE FOUND: "${m.title}" has same snapshots as Crowned Champions!`);
                    championsDuplicates++;
                }
            });

            const fs = require('fs');
            const validationData = {
                spark: {
                    title: spark.title,
                    year: spark.year,
                    snapshots: spark.snapshots,
                    isUnique: sparkDuplicates === 0
                },
                champions: {
                    title: champions.title,
                    year: champions.year,
                    snapshots: champions.snapshots,
                    isUnique: championsDuplicates === 0
                }
            };
            fs.writeFileSync('snapshots_verify.json', JSON.stringify(validationData, null, 2));
            console.log('Verification data written to snapshots_verify.json');
        }

    } catch (error) {
        console.error(error);
    } finally {
        await mongoose.disconnect();
        console.log('\nDisconnected.');
    }
}

verifySpecific();
