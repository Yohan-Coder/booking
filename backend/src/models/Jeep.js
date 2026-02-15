import mongoose from 'mongoose';

const jeepSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        trim: true,
        default: 'Standard'
    },
    park: {
        type: String,
        trim: true,
        default: 'Minneriya National Park'
    },
    price: {
        type: Number,
        default: 0,
        min: 0
    },
    image: {
        type: String,
        default: ''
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
    },
    registrationNumber: {
        type: String,
        required: true,
        unique: true
    },
    capacity: {
        type: Number,
        required: true,
        default: 6
    },
    availability: {
        type: [String],
        default: ['09:00', '11:00', '13:00', '15:00', '17:00']
    },
    operator: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    status: {
        type: String,
        enum: ['active', 'maintenance', 'inactive'],
        default: 'active'
    }
}, {
    timestamps: true
});

const Jeep = mongoose.model('Jeep', jeepSchema);

export default Jeep;
