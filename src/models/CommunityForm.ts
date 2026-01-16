import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICommunityForm extends Document {
    name: string;
    phone: string;
    interest?: string;
    createdAt: Date;
}

const CommunityFormSchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    interest: {
        type: String,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Prevent model overwrite during hot reload
const CommunityForm: Model<ICommunityForm> = mongoose.models.CommunityForm || mongoose.model<ICommunityForm>('CommunityForm', CommunityFormSchema);

export default CommunityForm;
