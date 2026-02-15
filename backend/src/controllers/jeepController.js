import Jeep from '../models/Jeep.js';

// Get all jeeps
export const getAllJeeps = async (req, res) => {
    try {
        const jeeps = await Jeep.find({ status: 'active' }).populate('operator', 'name email');
        res.json(jeeps);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single jeep
export const getJeepById = async (req, res) => {
    try {
        const jeep = await Jeep.findById(req.params.id).populate('operator', 'name email');
        if (!jeep) {
            return res.status(404).json({ message: 'Jeep not found' });
        }
        res.json(jeep);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create jeep (admin/operator only)
export const createJeep = async (req, res) => {
    try {
        const {
            name,
            type,
            park,
            price,
            image,
            rating,
            reviews,
            features,
            registrationNumber,
            capacity,
            availability
        } = req.body;

        const jeep = await Jeep.create({
            name,
            type,
            park,
            price,
            image,
            rating,
            reviews,
            features,
            registrationNumber,
            capacity,
            availability,
            operator: req.user._id
        });

        res.status(201).json(jeep);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Registration number already exists' });
        }
        res.status(500).json({ message: error.message });
    }
};

// Update jeep
export const updateJeep = async (req, res) => {
    try {
        const jeep = await Jeep.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!jeep) {
            return res.status(404).json({ message: 'Jeep not found' });
        }

        res.json(jeep);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete jeep
export const deleteJeep = async (req, res) => {
    try {
        const jeep = await Jeep.findByIdAndDelete(req.params.id);

        if (!jeep) {
            return res.status(404).json({ message: 'Jeep not found' });
        }

        res.json({ message: 'Jeep deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
