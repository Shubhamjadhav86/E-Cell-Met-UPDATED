import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMilestone extends Document {
    title: string;
    year: number;
    slug: string;
    description?: string;
    images: string[];
    createdAt: Date;
}

const MilestoneSchema: Schema = new Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title'],
    },
    year: {
        type: Number,
        required: [true, 'Please provide a year'],
    },
    slug: {
        type: String,
        required: [true, 'Please provide a slug'],
        unique: true,
    },
    description: {
        type: String,
    },
    images: {
        type: [String],
        default: [],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Prevent model overwrite during hot reload
const Milestone: Model<IMilestone> = mongoose.models.Milestone || mongoose.model<IMilestone>('Milestone', MilestoneSchema);

export default Milestone;
