const mongoose = require('mongoose');
const fs = require('fs');

// Hardcoding URI
const uri = "mongodb+srv://ecell:ecell2025DB@cluster0.pnek51j.mongodb.net/EcellDB";

const MilestoneSchema = new mongoose.Schema({
    title: String,
    snapshots: [String]
}, { collection: 'milestones' });

const Milestone = mongoose.models.Milestone || mongoose.model('Milestone', MilestoneSchema);

async function listMissing() {
    try {
        await mongoose.connect(uri);
        const allMilestones = await Milestone.find({});

        const missing = allMilestones.filter(m => !m.snapshots || m.snapshots.length === 0);

        const output = missing.map(m => m.title).join('\n');

        fs.writeFileSync('missing.txt', output, 'utf8');
        console.log('Written to missing.txt');

    } catch (error) {
        console.error(error);
    } finally {
        await mongoose.disconnect();
    }
}

listMissing();
