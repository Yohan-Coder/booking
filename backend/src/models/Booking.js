import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    jeep: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Jeep',
        required: true
    },
    jeepName: {
        type: String,
        required: true
    },
    jeepSnapshot: {
        name: {
            type: String,
            required: true
        },
        type: {
            type: String,
            default: ''
        },
        park: {
            type: String,
            default: ''
        },
        price: {
            type: Number,
            default: 0
        },
        image: {
            type: String,
            default: ''
        },
        capacity: {
            type: Number,
            default: 0
        },
        rating: {
            type: Number,
            default: 0
        },
        reviews: {
            type: Number,
            default: 0
        },
        features: {
            type: [String],
            default: []
        }
    },
    tripDate: {
        type: String,
        required: true
    },
    tripTime: {
        type: String,
        required: true
    },
    park: {
        type: String,
        required: true
    },
    totalAmount: {
        type: Number,
        required: true,
        min: 0
    },
    paymentMethod: {
        type: String,
        enum: ['card', 'paypal', 'bank'],
        required: true
    },
    billingInfo: {
        email: {
            type: String,
            required: true
        },
        phone: {
            type: String,
            required: true
        },
        address: {
            type: String,
            default: ''
        }
    },
    ticketQR: {
        type: String
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed'],
        default: 'confirmed'
    },
    numberOfPassengers: {
        type: Number,
        default: 1
    }
}, {
    timestamps: true
});

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
