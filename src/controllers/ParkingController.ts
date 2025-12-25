import { Request, Response } from 'express';
import { ParkingService } from '../services/ParkingService';

const parkingService = new ParkingService();

export const enterGate = async (req: Request, res: Response) => {
    try {
        const { regNo, type, ownerName } = req.body;
        const result = await parkingService.processEntry(regNo, type, ownerName);
        res.status(201).json({ success: true, data: result });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const exitGate = async (req: Request, res: Response) => {
    try {
        const { ticketId } = req.body;
        const result = await parkingService.processExit(ticketId);
        res.status(200).json({ success: true, data: result });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};