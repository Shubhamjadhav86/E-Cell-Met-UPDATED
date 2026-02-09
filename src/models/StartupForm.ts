import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IStartupForm extends Document {
    name: string;
    email: string;
    phone: string;
    startupName: string;
    stage: string;
    domain: string;
    website?: string;
    idea: string;
    images: string[];
    status: 'pending' | 'approved' | 'rejected';
    formType: 'STARTUP';
    createdAt: Date;
}

const StartupFormSchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    startupName: {
        type: String,
        required: true,
    },
    stage: {
        type: String,
        required: true,
    },
    domain: {
        type: String,
        required: true,
    },
    website: {
        type: String,
    },
    idea: {
        type: String,
        required: true,
    },
    images: {
        type: [String],
        default: [],
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    formType: {
        type: String,
        default: 'STARTUP',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Prevent model overwrite during hot reload
const StartupForm: Model<IStartupForm> = mongoose.models.StartupForm || mongoose.model<IStartupForm>('StartupForm', StartupFormSchema);

export default StartupForm;
