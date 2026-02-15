import express from 'express';
import {
    createBooking,
    getMyBookings,
    getAllBookings,
    getBookingById,
    updateBookingStatus,
    cancelBooking
} from '../controllers/bookingController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, createBooking);
router.get('/my', authenticate, getMyBookings);
router.get('/', authenticate, authorize('admin', 'operator'), getAllBookings);
router.get('/:id', authenticate, getBookingById);
router.put('/:id/status', authenticate, authorize('admin', 'operator'), updateBookingStatus);
router.delete('/:id', authenticate, cancelBooking);

export default router;
