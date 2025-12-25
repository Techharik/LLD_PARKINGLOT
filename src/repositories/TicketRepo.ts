import { Ticket, ITicket } from '../models/Ticket';

export class TicketRepo {
    async createTicket(vehicleId: string, spotId: string): Promise<ITicket> {
        return await Ticket.create({ vehicleId, spotId });
    }

    async findActiveTicket(ticketId: string): Promise<ITicket | null> {
        return await Ticket.findById(ticketId);
    }

    async closeTicket(ticketId: string, fee: number, exitTime: Date) {
        return await Ticket.findByIdAndUpdate(ticketId, {
            $set: { exitTime, fee }
        }, { new: true });
    }
}