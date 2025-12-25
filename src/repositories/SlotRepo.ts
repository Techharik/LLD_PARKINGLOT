import { ParkingSlot, SlotType, SlotStatus, IParkingSlot } from '../models/ParkingSlot';

export class SlotRepo {

    /**
     * ATOMIC OPERATION: Find available slot and update to OCCUPIED in one go.
     * This relies on MongoDB's document locking to prevent race conditions.
     */
    async findAndBookSlot(type: SlotType, vehicleId: string): Promise<IParkingSlot | null> {
        return await ParkingSlot.findOneAndUpdate(
            {
                type: type,
                status: SlotStatus.AVAILABLE,
                isClosed: false
            },
            {
                $set: {
                    status: SlotStatus.OCCUPIED,
                    currVecId: vehicleId
                }
            },
            {
                new: true, // Return the modified document
                sort: { floorNumber: 1, _id: 1 } // Fill lower floors first
            }
        );
    }

    async freeSlot(slotId: string) {
        return await ParkingSlot.findByIdAndUpdate(slotId, {
            $set: { status: SlotStatus.AVAILABLE, currVecId: null }
        });
    }
}