import { SlotRepo } from '../repositories/SlotRepo';
import { TicketRepo } from '../repositories/TicketRepo';
import { Vehicle } from '../models/Vehicle';
import { SlotType } from '../models/ParkingSlot';

export class ParkingService {
    private slotRepo: SlotRepo;
    private ticketRepo: TicketRepo;

    constructor() {
        this.slotRepo = new SlotRepo();
        this.ticketRepo = new TicketRepo();
    }

    private mapVehicleToSlot(vType: string): SlotType {
        if (vType === '2W') return SlotType.SMALL;
        if (vType === '4W') return SlotType.MEDIUM;
        return SlotType.LARGE;
    }

    async processEntry(regNo: string, vType: string, owner: string) {

        const vehicle = await Vehicle.findOneAndUpdate(
            { registerNumber: regNo },
            { $setOnInsert: { type: vType, ownerName: owner } },
            { upsert: true, new: true }
        );

        // 2. Atomic Find & Book Slot
        const neededSlotType = this.mapVehicleToSlot(vType);
        const bookedSlot = await this.slotRepo.findAndBookSlot(neededSlotType, vehicle.id);

        if (!bookedSlot) {
            throw new Error("PARKING FULL: No suitable slots available.");
        }

        // 3. Create Ticket
        const ticket = await this.ticketRepo.createTicket(vehicle.id, bookedSlot.id);

        return {
            ticketId: ticket._id,
            spotId: bookedSlot._id,
            floor: bookedSlot.floorNumber,
            vehicleNumber: vehicle.registerNumber
        };
    }

    async processExit(ticketId: string) {
        // 1. Validate Ticket
        const ticket = await this.ticketRepo.findActiveTicket(ticketId);
        if (!ticket || ticket.exitTime) {
            throw new Error("Invalid Ticket or Vehicle already exited.");
        }

        // 2. Calculate Fee
        const exitTime = new Date();
        const durationMs = exitTime.getTime() - ticket.entryTime.getTime();
        const durationHours = durationMs / (1000 * 60 * 60);
        const fee = Math.max(10, Math.ceil(durationHours) * 10); // Min $10, $10/hr

        // 3. Close Ticket
        const updatedTicket = await this.ticketRepo.closeTicket(ticketId, fee, exitTime);

        // 4. Free the Slot
        await this.slotRepo.freeSlot(ticket.spotId.toString());

        return updatedTicket;
    }
}