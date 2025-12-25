Design the low-level architecture for a backend system of a smart parking lot. This system should handle vehicle entry and exit management, parking space allocation, and fee calculation.

## Class Diagram
![class Diagam](<Screenshot 2025-12-25 212535.png>)

## ERD Diagram
![ERD Diagram](<Screenshot 2025-12-25 212547.png>)

NOTE ERD diagrams connectors are not added to this project. Desgined for schema for a NOSQL DB.
```markdown
# Parking Lot System (Low-Level Design)

A complete, production-ready Low-Level Design (LLD) implementation of a Parking Lot Management System using **Node.js**, **TypeScript**, and **MongoDB**.

This project demonstrates a layered architecture (Controller-Service-Repository) and handles high concurrency using MongoDB atomic operations to prevent race conditions (double bookings).

---

## 🚀 Features

* **Layered Architecture:** Clear separation of concerns (Controllers, Services, Repositories).
* **Concurrency Handling:** Uses atomic MongoDB operations (`findOneAndUpdate`) to ensure thread-safe parking spot booking without explicit locking code.
* **Scalable DB Schema:** Normalized MongoDB schemas for Parking Slots, Tickets, and Vehicles.
* **Automated Seeding:** Includes a script to initialize the parking lot with multiple floors and slot types.
* **TypeScript:** Fully typed codebase for reliability and maintainability.

---

## 🛠️ Tech Stack

* **Runtime:** Node.js
* **Language:** TypeScript
* **Database:** MongoDB (Local or Atlas)
* **Framework:** Express.js
* **ODM:** Mongoose

---

## 📂 Project Structure

```text
src/
├── config/             # Database connection logic
├── controllers/        # Express Route Handlers (Gate Entry/Exit)
├── models/             # Mongoose Schemas (ParkingSlot, Ticket, Vehicle)
├── repositories/       # Data Access Layer (Atomic DB operations)
├── services/           # Business Logic (Parking rules, Fee calculation)
├── app.ts              # Entry point
└── seed.ts             # Database seeding script

```

---

## ⚙️ Installation & Setup

### 1. Prerequisites

* Node.js installed (v16+)
* MongoDB running locally on port `27017` OR a MongoDB Atlas URI.

### 2. Install Dependencies

Initialize the project and install the required packages:

```bash
npm init -y
npm install express mongoose dotenv
npm install -D typescript ts-node @types/node @types/express

```

*Note: Ensure your `package.json` and `tsconfig.json` are configured as per the project files.*

### 3. Environment Configuration

Create a `.env` file in the root directory (optional if using local default):

```env
MONGO_URI=mongodb://localhost:27017/parking_lot
PORT=3000

```

---

## 🏃‍♂️ How to Run

### Step 1: Initialize Database (One-time)

Run the seed script to create the parking floors and empty slots in MongoDB.

```bash
npm run seed

```

*Output: `Seeded 36 parking slots across 3 floors.*`

### Step 2: Start the Server

Start the application in development mode:

```bash
npm start

```

*Output:*

```text
MongoDB Connected: 127.0.0.1
Server running on http://localhost:3000
Endpoints: POST /api/entry, POST /api/exit

```

---

## 🔌 API Documentation

### 1. Vehicle Entry (Gate)

Allocates the nearest available slot and generates a ticket.

* **Endpoint:** `POST /api/entry`
* **Body:**
```json
{
  "regNo": "KA-01-AB-1234",
  "type": "4W",
  "ownerName": "John Doe"
}

```


*(Types: "2W" = Bike, "4W" = Car, "8W" = Truck)*
* **Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "ticketId": "64e5f...",
    "spotId": "64e5a...",
    "floor": 1,
    "vehicleNumber": "KA-01-AB-1234"
  }
}

```



### 2. Vehicle Exit (Gate)

Processes payment, closes the ticket, and frees up the parking slot.

* **Endpoint:** `POST /api/exit`
* **Body:**
```json
{
  "ticketId": "64e5f..."
}

```


* **Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "64e5f...",
    "fee": 20,
    "exitTime": "2023-12-25T10:30:00.000Z",
    "status": "PAID"
  }
}

```



---

## 🧠 Core Logic Explanation

### Atomic Booking Strategy

To prevent two vehicles from booking the same slot simultaneously, the `SlotRepo` uses a specific MongoDB query:

```typescript
// Finds a slot that is AVAILABLE and sets it to OCCUPIED in a single atomic step.
await ParkingSlot.findOneAndUpdate(
  { type: type, status: 'AVAILABLE', isClosed: false },
  { $set: { status: 'OCCUPIED', currVecId: vehicleId } },
  { new: true }
);

```

This ensures data integrity without the need for complex mutexes or locking mechanisms in the application layer.

```

```