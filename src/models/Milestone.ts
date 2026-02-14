import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMilestone extends Document {
    id: string; // Add id field
    title: string;
    year: string;
    description?: string;
    details?: {
        aboutHeading?: string;
        fullDescription?: string;
        highlightsHeading?: string;
        stats?: { value: string; label: string }[];
    };
    // Deprecated / Compatibility
    shortDescription?: string;
    longDescription?: string;
    coverImage?: string;

    images: string[];
    snapshots?: string[];
    themeColor?: string;
    createdAt: Date;
}

const MilestoneSchema: Schema = new Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title'],
    },
    id: {
        type: String,
        required: [true, 'Please provide an id/slug'],
        unique: true,
    },
    year: {
        type: String,
        required: [true, 'Please provide a year'],
    },
    description: {
        type: String,
    },
    details: {
        aboutHeading: String,
        fullDescription: String,
        highlightsHeading: String,
        stats: [{
            value: String,
            label: String
        }]
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    // Maintain backward compatibility with old fields if necessary, or they can be optional
    shortDescription: String,
    longDescription: String,
    coverImage: String,
    images: {
        type: [String],
        default: [],
    },
    snapshots: {
        type: [String],
        default: [],
    },
    themeColor: {
        type: String,
    },

}, { collection: 'milestones' });

// Prevent model overwrite during hot reload
const Milestone: Model<IMilestone> = mongoose.models.Milestone || mongoose.model<IMilestone>('Milestone', MilestoneSchema);

export default Milestone;
