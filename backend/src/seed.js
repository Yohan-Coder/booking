import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Jeep from './models/Jeep.js';
import User from './models/User.js';

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();

        // Clear existing jeeps
        await Jeep.deleteMany({});
        console.log('Cleared existing jeeps');

        // Create sample admin user if doesn't exist
        let admin = await User.findOne({ email: 'admin@jeepbooking.com' });
        if (!admin) {
            admin = await User.create({
                name: 'Admin User',
                email: 'admin@jeepbooking.com',
                password: 'admin123',
                role: 'admin'
            });
            console.log('Created admin user');
        }

        // Sample jeeps
        const jeeps = [
            {
                name: 'Safari King 4x4',
                type: 'Premium',
                park: 'Minneriya National Park',
                price: 8500,
                image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80',
                rating: 4.8,
                reviews: 124,
                features: ['AC', 'Roof Hatch', 'Binoculars', 'Water Bottles', 'Expert Guide'],
                registrationNumber: 'JEP-001',
                capacity: 6,
                availability: ['morning', 'afternoon'],
                operator: admin._id,
                status: 'active'
            },
            {
                name: 'Wild Explorer',
                type: 'Standard',
                park: 'Minneriya National Park',
                price: 7500,
                image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
                rating: 4.6,
                reviews: 98,
                features: ['Comfortable Seating', 'Camera Support', 'Guide', 'Refreshments'],
                registrationNumber: 'JEP-002',
                capacity: 6,
                availability: ['morning', 'afternoon'],
                operator: admin._id,
                status: 'active'
            },
            {
                name: 'Nature Cruiser',
                type: 'Budget',
                park: 'Kaudulla National Park',
                price: 6500,
                image: 'https://images.unsplash.com/photo-1624806992928-380fb5421d7c?auto=format&fit=crop&w=800&q=80',
                rating: 4.5,
                reviews: 76,
                features: ['Basic Comfort', 'Local Guide', 'Water Supply'],
                registrationNumber: 'JEP-003',
                capacity: 4,
                availability: ['morning', 'afternoon'],
                operator: admin._id,
                status: 'active'
            },
            {
                name: 'Mountain Explorer 1',
                type: 'Premium',
                park: 'Kaudulla National Park',
                price: 8800,
                image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=800&q=80',
                rating: 4.7,
                reviews: 86,
                features: ['AC', 'Roof Hatch', 'Wildlife Guide'],
                registrationNumber: 'JEP-004',
                capacity: 6,
                availability: ['morning', 'afternoon'],
                operator: admin._id,
                status: 'active'
            },
            {
                name: 'Trail Blazer 4',
                type: 'Standard',
                park: 'Minneriya National Park',
                price: 7200,
                image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
                rating: 4.4,
                reviews: 63,
                features: ['Comfort Seating', 'Camera Support'],
                registrationNumber: 'JEP-005',
                capacity: 6,
                availability: ['morning', 'afternoon'],
                operator: admin._id,
                status: 'active'
            }
        ];

        await Jeep.insertMany(jeeps);
        console.log('✓ Sample jeeps created successfully!');
        console.log('\nAdmin credentials:');
        console.log('Email: admin@jeepbooking.com');
        console.log('Password: admin123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
