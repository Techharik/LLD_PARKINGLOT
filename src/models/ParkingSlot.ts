import mongoose, { Schema, Document } from 'mongoose';

export enum SlotType { SMALL = 'SMALL', MEDIUM = 'MEDIUM', LARGE = 'LARGE' }
export enum SlotStatus { AVAILABLE = 'AVAILABLE', OCCUPIED = 'OCCUPIED' }

export interface IParkingSlot extends Document {
    floorNumber: number;
    type: SlotType;
    status: SlotStatus;
    isClosed: boolean;
    currVecId?: mongoose.Types.ObjectId;
}

const ParkingSlotSchema = new Schema({
    floorNumber: { type: Number, required: true },
    type: { type: String, enum: Object.values(SlotType), required: true },
    status: { type: String, enum: Object.values(SlotStatus), default: SlotStatus.AVAILABLE },
    isClosed: { type: Boolean, default: false },
    currVecId: { type: Schema.Types.ObjectId, ref: 'Vehicle', default: null }
}, { versionKey: false });

// Compound index for optimized searching
ParkingSlotSchema.index({ type: 1, status: 1, floorNumber: 1 });

export const ParkingSlot = mongoose.model<IParkingSlot>('ParkingSlot', ParkingSlotSchema);