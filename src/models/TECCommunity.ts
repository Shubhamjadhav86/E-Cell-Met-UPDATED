import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITECCommunity extends Document {
    name: string;
    email: string;
    whatsappNumber: string;
    startupName: string;
    domain: string;
    stage: string;
    message: string;
    createdAt: Date;
}

const TECCommunitySchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    whatsappNumber: {
        type: String,
        required: true,
    },
    startupName: {
        type: String,
        required: true,
    },
    domain: {
        type: String,
        required: true,
    },
    stage: {
        type: String,
        required: true,
    },
    message: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Prevent model overwrite during hot reload
const TECCommunity: Model<ITECCommunity> = mongoose.models.TECCommunity || mongoose.model<ITECCommunity>('TECCommunity', TECCommunitySchema);

export default TECCommunity;
