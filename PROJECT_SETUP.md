# Jeep Booking System - Full Stack Setup Guide

This is a complete Jeep Booking System with React frontend and Node.js + Express + MongoDB backend.

## Project Structure

```
.
├── backend/                 # Node.js + Express + MongoDB backend
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── models/         # MongoDB models (User, Jeep, Booking)
│   │   ├── controllers/    # Business logic
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Authentication middleware
│   │   ├── seed.js         # Sample data seeder
│   │   └── server.js       # Express server
│   └── package.json
│
├── src/                    # React frontend
│   ├── components/
│   ├── pages/
│   ├── state/             # Redux state management
│   └── interceptors/      # Axios configuration
│
└── package.json
```

## Backend Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure MongoDB
Edit `backend/.env` and update your MongoDB connection URL:
```
PORT=5050
MONGO_URL=mongodb+srv://root:YOUR_PASSWORD@cluster1.neixxtk.mongodb.net/jeep-booking?retryWrites=true&w=majority
JWT_SECRET=tripzysecret
```

**Replace `YOUR_PASSWORD` with your actual MongoDB password.**

### 4. Seed Sample Data (Optional but Recommended)
```bash
npm run seed
```

This creates:
- Admin user (email: admin@jeepbooking.com, password: admin123)
- 5 sample jeeps with different capacities and time slots

### 5. Start Backend Server
```bash
npm run dev
```

Server will run on `http://localhost:5050`

## Frontend Setup

### 1. Navigate to Project Root
```bash
cd ..
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
The `.env` file is already configured:
```
VITE_API_BASE_URL=http://localhost:5050
```

### 4. Start Frontend Development Server
```bash
npm run dev
```

Frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

## Running the Full Application

### Step 1: Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```

### Step 2: Start Frontend (Terminal 2)
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /user/signup` - Register new user
- `POST /user/login` - Login user
- `GET /user/me` - Get current user profile

### Jeeps
- `GET /jeeps` - Get all available jeeps
- `GET /jeeps/:id` - Get single jeep details
- `POST /jeeps` - Create new jeep (admin/operator)
- `PUT /jeeps/:id` - Update jeep (admin/operator)
- `DELETE /jeeps/:id` - Delete jeep (admin)

### Bookings
- `POST /bookings` - Create new booking
- `GET /bookings/my` - Get user's bookings
- `GET /bookings` - Get all bookings (admin)
- `GET /bookings/:id` - Get single booking
- `PUT /bookings/:id/status` - Update booking status (admin)
- `DELETE /bookings/:id` - Cancel booking

## Default Credentials

After running the seed script:

**Admin Account:**
- Email: admin@jeepbooking.com
- Password: admin123

**Create your own user:**
- Use the signup page to create a regular user account

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- Redux Toolkit
- React Router
- Tailwind CSS
- Axios
- Lucide React (icons)
- React QR Code

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs (password hashing)
- QRCode (ticket generation)
- CORS

## Features

- User authentication (signup/login)
- Browse available jeeps
- Book jeeps for specific dates and times
- QR code ticket generation
- View booking history
- Admin panel for managing jeeps and bookings
- Role-based access control (user, admin, operator)

## Development Notes

- Backend runs on port 5050
- Frontend uses Vite's default port (usually 5173)
- MongoDB connection is configured for MongoDB Atlas
- JWT tokens expire after 7 days
- All bookings automatically generate QR code tickets
- CORS is enabled for all origins in development

## Troubleshooting

### Backend won't start
- Check MongoDB connection string in `backend/.env`
- Ensure MongoDB Atlas allows connections from your IP
- Verify all dependencies are installed

### Frontend can't connect to backend
- Ensure backend is running on port 5050
- Check `VITE_API_BASE_URL` in frontend `.env`
- Clear browser cache and restart dev server

### Database connection issues
- Verify MongoDB credentials
- Check network access in MongoDB Atlas
- Ensure database name is correct in connection string
