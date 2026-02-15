import express from 'express';
import {
    getAllJeeps,
    getJeepById,
    createJeep,
    updateJeep,
    deleteJeep
} from '../controllers/jeepController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllJeeps);
router.get('/:id', getJeepById);
router.post('/', authenticate, authorize('admin', 'operator'), createJeep);
router.put('/:id', authenticate, authorize('admin', 'operator'), updateJeep);
router.delete('/:id', authenticate, authorize('admin'), deleteJeep);

export default router;
