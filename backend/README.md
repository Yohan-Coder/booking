# Jeep Booking Backend API

Node.js + Express + MongoDB backend for the Jeep Booking System.

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
The `.env` file is already created with the following variables:
```
PORT=5050
MONGO_URL=mongodb+srv://root:12345@cluster1.neixxtk.mongodb.net/jeep-booking?retryWrites=true&w=majority
JWT_SECRET=tripzysecret
```

**Important**: Update the MongoDB password in MONGO_URL with your actual password.

### 3. Run the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will start on `http://localhost:5050`

## API Endpoints

### Authentication Routes (`/user`)
- `POST /user/signup` - Register new user
- `POST /user/login` - Login user
- `GET /user/me` - Get current user (protected)

### Jeep Routes (`/jeeps`)
- `GET /jeeps` - Get all active jeeps
- `GET /jeeps/:id` - Get single jeep
- `POST /jeeps` - Create jeep (admin/operator only)
- `PUT /jeeps/:id` - Update jeep (admin/operator only)
- `DELETE /jeeps/:id` - Delete jeep (admin only)

### Booking Routes (`/bookings`)
- `POST /bookings` - Create new booking (protected)
- `GET /bookings/my` - Get user's bookings (protected)
- `GET /bookings` - Get all bookings (admin/operator only)
- `GET /bookings/:id` - Get single booking (protected)
- `PUT /bookings/:id/status` - Update booking status (admin/operator only)
- `DELETE /bookings/:id` - Cancel booking (protected)

## Database Models

### User
- name, email, password
- role: 'user', 'admin', or 'operator'

### Jeep
- name, registrationNumber, capacity
- availability (time slots)
- operator, status

### Booking
- user, jeep, jeepName
- tripDate, tripTime
- ticketQR (auto-generated)
- status, numberOfPassengers

## Seeding Sample Data

To add sample jeeps to your database, run the seed script:
```bash
node src/seed.js
```

This will create sample jeeps that you can use for testing.
