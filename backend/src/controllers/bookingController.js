import Booking from '../models/Booking.js';
import Jeep from '../models/Jeep.js';
import QRCode from 'qrcode';

// Create booking
export const createBooking = async (req, res) => {
    try {
        const {
            jeepId,
            tripDate,
            tripTime,
            numberOfPassengers = 1,
            park,
            paymentMethod,
            totalAmount,
            billingInfo
        } = req.body;

        // Verify jeep exists
        const jeep = await Jeep.findById(jeepId);
        if (!jeep) {
            return res.status(404).json({ message: 'Jeep not found' });
        }

        // Support both legacy clock slots and current morning/afternoon slots
        const hasExactAvailability = jeep.availability.includes(tripTime);
        const hasLegacyClockSlots = jeep.availability.some((slot) => slot.includes(':'));
        const isUiSlot = tripTime === 'morning' || tripTime === 'afternoon';
        const isAvailable = hasExactAvailability || (isUiSlot && hasLegacyClockSlots);

        // Check if time slot is available
        if (!isAvailable) {
            return res.status(400).json({ message: 'Time slot not available' });
        }

        // Create booking
        const booking = await Booking.create({
            user: req.user._id,
            jeep: jeepId,
            jeepName: jeep.name,
            jeepSnapshot: {
                name: jeep.name,
                type: jeep.type || '',
                park: jeep.park || '',
                price: jeep.price || 0,
                image: jeep.image || '',
                capacity: jeep.capacity || 0,
                rating: jeep.rating || 0,
                reviews: jeep.reviews || 0,
                features: jeep.features || []
            },
            tripDate,
            tripTime,
            numberOfPassengers,
            park: park || 'Unknown Park',
            paymentMethod: paymentMethod || 'card',
            totalAmount: typeof totalAmount === 'number' ? totalAmount : 0,
            billingInfo: {
                email: billingInfo?.email || req.user.email || '',
                phone: billingInfo?.phone || 'N/A',
                address: billingInfo?.address || ''
            }
        });

        // Generate QR code
        const qrData = JSON.stringify({
            bookingId: booking._id,
            jeepName: jeep.name,
            tripDate,
            tripTime,
            passenger: req.user.name
        });

        const ticketQR = await QRCode.toDataURL(qrData);
        booking.ticketQR = ticketQR;
        await booking.save();

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get user bookings
export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id })
            .populate('jeep', 'name registrationNumber type park price image capacity rating reviews features')
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all bookings (admin only)
export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'name email')
            .populate('jeep', 'name registrationNumber type park price image capacity rating reviews features')
            .sort({ createdAt: -1 });

        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single booking
export const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('user', 'name email')
            .populate('jeep', 'name registrationNumber type park price image capacity rating reviews features');

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user owns this booking or is admin
        if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update booking status
export const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Cancel booking
export const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user owns this booking
        if (booking.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Access denied' });
        }

        booking.status = 'cancelled';
        await booking.save();

        res.json({ message: 'Booking cancelled successfully', booking });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
