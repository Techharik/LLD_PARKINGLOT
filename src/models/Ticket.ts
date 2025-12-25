import mongoose, { Schema, Document } from 'mongoose';

export interface ITicket extends Document {
    vehicleId: mongoose.Types.ObjectId;
    spotId: mongoose.Types.ObjectId;
    entryTime: Date;
    exitTime?: Date;
    fee?: number;
}

const TicketSchema = new Schema({
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    spotId: { type: Schema.Types.ObjectId, ref: 'ParkingSlot', required: true },
    entryTime: { type: Date, default: Date.now },
    exitTime: Date,
    fee: Number
});

export const Ticket = mongoose.model<ITicket>('Ticket', TicketSchema);