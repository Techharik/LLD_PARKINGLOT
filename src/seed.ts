import mongoose from 'mongoose';
import { connectDB } from './config/database';
import { ParkingSlot, SlotType } from './models/ParkingSlot';

const seedParkingLot = async () => {
    await connectDB();

    // Clear existing
    await ParkingSlot.deleteMany({});

    const slots = [];

    // Create 3 Floors
    for (let floor = 1; floor <= 3; floor++) {
        // 5 Small slots
        for (let i = 0; i < 5; i++) {
            slots.push({ floorNumber: floor, type: SlotType.SMALL });
        }
        // 5 Medium slots
        for (let i = 0; i < 5; i++) {
            slots.push({ floorNumber: floor, type: SlotType.MEDIUM });
        }
        // 2 Large slots
        for (let i = 0; i < 2; i++) {
            slots.push({ floorNumber: floor, type: SlotType.LARGE });
        }
    }

    await ParkingSlot.insertMany(slots);
    console.log(`Seeded ${slots.length} parking slots across 3 floors.`);
    process.exit();
};

seedParkingLot();