import express from 'express';
import { connectDB } from './config/database';
import { enterGate, exitGate } from './controllers/ParkingController';

const app = express();
app.use(express.json());

// Routes
app.post('/api/entry', enterGate);
app.post('/api/exit', exitGate);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log(`Endpoints: POST /api/entry, POST /api/exit`);
    });
};

startServer();