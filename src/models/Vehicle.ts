import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicle extends Document {
    registerNumber: string;
    type: string;
    ownerName?: string;
}

const VehicleSchema = new Schema({
    registerNumber: { type: String, required: true, unique: true },
    type: { type: String, enum: ['2W', '4W', '8W'], required: true },
    ownerName: String
}, { timestamps: true });

export const Vehicle = mongoose.model<IVehicle>('Vehicle', VehicleSchema);